# Thần Khí Hiên Viên (C 3110-3111, S 3115-3117)

Tab Thần Khí of the character window, feature 990330, client build 29ee050459b0 only. Module
`server/src/gameplay/than-khi.cjs`, numbers `server/data/than-khi.json`, tests `server/tests/than-khi.test.cjs`.
Plugin `thankhi` in `main.js`, opcodes and reader `ht` in `chunk-NWZDK2JE.js`.

| packet | body |
|---|---|
| C 3110 Open | u32 config version the client holds, 0 for none |
| C 3111 Forge | i32 slot (worn or bag), u8 1 = use Phù Cường Hóa |
| S 3115 Info | str name, i32 weapon item shown, u8 4 x i32 worn, i16 lowest star (-1: set not complete), u16 n x i32 owned ids, u8 n x (u16 kinds, u8 tier), i32 atk, def, hp, crit, dodge of the collections |
| S 3116 Forge | u8 result (0 a star more, 1 the piece is lost, else nothing changed), i32 slot, i32 old id, i32 new id, str text |
| S 3117 Cfg | u32 version, str JSON |

The window takes no second try until S 3116 arrives, so every refusal is answered with it. S 3117 goes out before
S 3115, only when the version in C 3110 is not the current one (a hash of the JSON).

## The JSON of S 3117

`tiLe[10]` rates, `thienCongDo` and `tieuMoiLan` the material and its count, `phu` and `phuMoiLan` the charm,
`thatBaiMatMon` a failure destroys the piece, `mon[]` {`ma` first item id, `o` body slot, `ten`, `phu` the charm works
here, `tanCong` `phongThu` `sinhLuc` `baoKich` `neTranh` `tocDanh`: values for star 0..10}, `bo[]` {`sao`, `chu`} the
set effects, `nhom[]` {`ma`, `ten`, `ids`, `bo`} the tabs, `suuTap[]` {`ten`, `moc[]` {`so`}, `an`} the collections.

## Pieces

Item `first + star`: 350001 Bội Kiếm (body slot 65), 350021 Thần Giáp (66), 350041 Giới Chỉ (67), 350061 Kim Ấn (68).
Worn through C 261 like other gear. Their definitions carry no stats; `add` of the module is the only source.
LOCAL ids: 900120 Thiên Công Đồ, 900121 Phù Cường Hóa.

## Original, inferred and LOCAL

Original: the four base items, the stats of Bội Kiếm at star 0 and 10, one Thiên Công Đồ a try, the ten rates, a failure
keeps the piece, Phù Cường Hóa never fails and does not work on Bội Kiếm. Inferred: the item ids of star 1-10 (the
client computes `ma` + star). LOCAL: the curve between star 0 and 10, the stats of the other three pieces, the set
effects, the collection, the ids and icons of the two materials.
