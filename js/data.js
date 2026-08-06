// Dữ liệu danh sách audio/podcast
const audioData = [
    {
        id: 'tap_268',
        title: 'Tập 268 (Chương 1550 - 1554)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.1/Pham.Nhan.Tu.Tien.-.T.p.268.Ch.ng.1550.-.1554.m4a'
    },
    {
        id: 'tap_269',
        title: 'Tập 269 (Chương 1555 - 1559)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.1/Pham.Nhan.Tu.Tien.-.T.p.269.Ch.ng.1555.-.1559.m4a'
    },
    {
        id: 'tap_270',
        title: 'Tập 270 (Chương 1560 - 1564)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.1/Pham.Nhan.Tu.Tien.-.T.p.270.Ch.ng.1560.-.1564.m4a'
    },
    {
        id: 'tap_271',
        title: 'Tập 271 (Chương 1565 - 1569)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.271.Ch.ng.1565.-.1569.m4a'
    },
    {
        id: 'tap_272',
        title: 'Tập 272 (Chương 1570 - 1574)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.272.Ch.ng.1570.-.1574.m4a'
    },
    {
        id: 'tap_273',
        title: 'Tập 273 (Chương 1575 - 1579)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.273.Ch.ng.1575.-.1579.m4a'
    },
    {
        id: 'tap_274',
        title: 'Tập 274 (Chương 1580 - 1584)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.274.Ch.ng.1580.-.1584.m4a'
    },
    {
        id: 'tap_275',
        title: 'Tập 275 (Chương 1585 - 1589)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.275.Ch.ng.1585.-.1589.m4a'
    },
    {
        id: 'tap_276',
        title: 'Tập 276 (Chương 1590 - 1595)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.276.Ch.ng.1590.-.1595.m4a'
    },
    {
        id: 'tap_277',
        title: 'Tập 277 (Chương 1596 - 1600)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.277.Ch.ng.1596.-.1600.m4a'
    },
    {
        id: 'tap_278',
        title: 'Tập 278 (Chương 1601 - 1605)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.278.Ch.ng.1601.-.1605.m4a'
    },
    {
        id: 'tap_279',
        title: 'Tập 279 (Chương 1606 - 1610)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.279.Ch.ng.1606.-.1610.m4a'
    },
    {
        id: 'tap_280',
        title: 'Tập 280 (Chương 1611 - 1615)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.280.Ch.ng.1611.-.1615.m4a'
    },
    {
        id: 'tap_281',
        title: 'Tập 281 (Chương 1616 - 1618)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.281.Ch.ng.1616.-.1618.m4a'
    },
    {
        id: 'tap_282',
        title: 'Tập 282 (Chương 1619 - 1623)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.282.Ch.ng.1619.-.1623.m4a'
    },
    {
        id: 'tap_283',
        title: 'Tập 283 (Chương 1624 - 1628)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.283.Ch.ng.1624.-.1628.m4a'
    },
    {
        id: 'tap_284',
        title: 'Tập 284 (Chương 1629 - 1633)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.284.Ch.ng.1629.-.1633.m4a'
    },
    {
        id: 'tap_285',
        title: 'Tập 285 (Chương 1634 - 1638)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.285.Ch.ng.1634.-.1638.m4a'
    },
    {
        id: 'tap_286',
        title: 'Tập 286 (Chương 1639 - 1643)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.286.Ch.ng.1639.-.1643.m4a'
    },
    {
        id: 'tap_287',
        title: 'Tập 287 (Chương 1644 - 1648)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.287.Ch.ng.1644.-.1648.m4a'
    },
    {
        id: 'tap_288',
        title: 'Tập 288 (Chương 1649 - 1653)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.288.Ch.ng.1649.-.1653.m4a'
    },
    {
        id: 'tap_289',
        title: 'Tập 289 (Chương 1654 - 1658)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.289.Ch.ng.1654.-.1658.m4a'
    },
    {
        id: 'tap_290',
        title: 'Tập 290 (Chương 1659 - 1663)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.290.Ch.ng.1659.-.1663.m4a'
    },
    {
        id: 'tap_291',
        title: 'Tập 291 (Chương 1664 - 1668)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.291.Ch.ng.1664.-.1668.m4a'
    },
    {
        id: 'tap_292',
        title: 'Tập 292 (Chương 1669 - 1674)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.292.Ch.ng.1669.-.1674.m4a'
    },
    {
        id: 'tap_293',
        title: 'Tập 293 (Chương 1675 - 1679)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.293.Ch.ng.1675.-.1679.m4a'
    },
    {
        id: 'tap_294',
        title: 'Tập 294 (Chương 1680 - 1684)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.294.Ch.ng.1680.-.1684.m4a'
    },
    {
        id: 'tap_295',
        title: 'Tập 295 (Chương 1685 - 1689)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.295.Ch.ng.1685.-.1689.m4a'
    },
    {
        id: 'tap_296',
        title: 'Tập 296 (Chương 1690 - 1694)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.296.Ch.ng.1690.-.1694.m4a'
    },
    {
        id: 'tap_297',
        title: 'Tập 297 (Chương 1695 - 1699)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.297.Ch.ng.1695.-.1699.m4a'
    },
    {
        id: 'tap_298',
        title: 'Tập 298 (Chương 1700 - 1703)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.298.Ch.ng.1700.-.1703.m4a'
    },
    {
        id: 'tap_299',
        title: 'Tập 299 (Chương 1704 - 1708)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.299.Ch.ng.1704.-.1708.m4a'
    },
    {
        id: 'tap_300',
        title: 'Tập 300 (Chương 1709 - 1713)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.300.Ch.ng.1709.-.1713.m4a'
    }
];
