"""一次性重编址 ODF 孔位标签：把旧的重复标签（A1、A1…）改为含盘号的唯一标签（A1-1、A2-1…）。

幂等：已是新格式的孔位会被跳过（结果一致）。
用法：cd backend && python scripts/relabel_odf_slots.py
"""
import asyncio
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from sqlalchemy import select  # noqa: E402

from app.api.v1.odf import slot_label, tray_prefix  # noqa: E402
from app.core.db import SessionLocal  # noqa: E402
from app.models import OdfSlot, OdfTray, OdfUnit, Port  # noqa: E402


async def main():
    async with SessionLocal() as db:
        units = {u.id: u for u in (await db.execute(select(OdfUnit))).scalars()}
        trays = (await db.execute(select(OdfTray))).scalars().all()
        changed = 0
        for tray in trays:
            unit = units.get(tray.unit_id)
            if not unit:
                continue
            prefix = tray_prefix(unit, tray)
            slots = (await db.execute(
                select(OdfSlot).where(OdfSlot.tray_id == tray.id))).scalars().all()
            for s in slots:
                port = (await db.execute(
                    select(Port).where(Port.id == s.port_id))).scalar_one_or_none()
                if not port:
                    continue
                want = slot_label(prefix, s.row_label, s.col_no)
                if port.port_no != want:
                    print(f"  {port.port_no!r} -> {want!r}")
                    port.port_no = want
                    changed += 1
        await db.commit()
        print(f"\n共重编址 {changed} 个孔位")

    # 校验唯一性
    async with SessionLocal() as db:
        ports = (await db.execute(select(Port).where(Port.owner_type == "odf_slot"))).scalars().all()
        names = [p.port_no for p in ports]
        dup = {n for n in names if names.count(n) > 1}
        print(f"孔位总数 {len(names)}，重复标签 {len(dup)} 个", "-> PASS" if not dup else f"-> FAIL {dup}")
        print("样例:", sorted(names)[:6], "...", sorted(names)[-3:])


asyncio.run(main())
