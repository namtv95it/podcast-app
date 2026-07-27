// Dữ liệu danh sách audio/podcast
const audioData = [
    {
        id: 'tap_251',
        title: 'Tập 251 (Chương 1465 - 1469)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.1/Pham.Nhan.Tu.Tien.-.T.p.251.Ch.ng.1465.-.1469.m4a'
    },
    {
        id: 'tap_252',
        title: 'Tập 252 (Chương 1470 - 1475)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.1/Pham.Nhan.Tu.Tien.-.T.p.252.Ch.ng.1470.-.1475.m4a'
    },
    {
        id: 'tap_253',
        title: 'Tập 253 (Chương 1476 - 1479)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.1/Pham.Nhan.Tu.Tien.-.T.p.253.Ch.ng.1476.-.1479.m4a'
    },
    {
        id: 'tap_254',
        title: 'Tập 254 (Chương 1481 - 1485)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.1/Pham.Nhan.Tu.Tien.-.T.p.254.Ch.ng.1481.-.1485.m4a'
    },
    {
        id: 'tap_255',
        title: 'Tập 255 (Chương 1486 - 1490)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.1/Pham.Nhan.Tu.Tien.-.T.p.255.Ch.ng.1486.-.1490.m4a'
    },
    {
        id: 'tap_256',
        title: 'Tập 256 (Chương 1491 - 1495)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.1/Pham.Nhan.Tu.Tien.-.T.p.256.Ch.ng.1491.-.1495.m4a'
    },
    {
        id: 'tap_257',
        title: 'Tập 257 (Chương 1496 - 1500)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.1/Pham.Nhan.Tu.Tien.-.T.p.257.Ch.ng.1496.-.1500.m4a'
    },
    {
        id: 'tap_258',
        title: 'Tập 258 (Chương 1501 - 1505)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.1/Pham.Nhan.Tu.Tien.-.T.p.258.Ch.ng.1501.-.1505.m4a'
    },
    {
        id: 'tap_259',
        title: 'Tập 259 (Chương 1506 - 1510)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.1/Pham.Nhan.Tu.Tien.-.T.p.259.Ch.ng.1506.-.1510.m4a'
    },
    {
        id: 'tap_260',
        title: 'Tập 260 (Chương 1511 - 1515)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.1/Pham.Nhan.Tu.Tien.-.T.p.260.Ch.ng.1511.-.1515.m4a'
    },
    {
        id: 'tap_261',
        title: 'Tập 261 (Chương 1516 - 1520)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.1/Pham.Nhan.Tu.Tien.-.T.p.261.Ch.ng.1516.-.1520.m4a'
    },
    {
        id: 'tap_262',
        title: 'Tập 262 (Chương 1521 - 1525)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.1/Pham.Nhan.Tu.Tien.-.T.p.262.Ch.ng.1521.-.1525.m4a'
    },
    {
        id: 'tap_263',
        title: 'Tập 263 (Chương 1526 - 1530)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.1/Pham.Nhan.Tu.Tien.-.T.p.263.Ch.ng.1526.-.1530.m4a'
    },
    {
        id: 'tap_264',
        title: 'Tập 264 (Chương 1531 - 1535)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.1/Pham.Nhan.Tu.Tien.-.T.p.264.Ch.ng.1531.-.1535.m4a'
    },
    {
        id: 'tap_265',
        title: 'Tập 265 (Chương 1536 - 1540)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.1/Pham.Nhan.Tu.Tien.-.T.p.265.Ch.ng.1536.-.1540.m4a'
    },
    {
        id: 'tap_266',
        title: 'Tập 266 (Chương 1541 - 1545)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.1/Pham.Nhan.Tu.Tien.-.T.p.266.Ch.ng.1541.-.1545.m4a'
    },
    {
        id: 'tap_267',
        title: 'Tập 267 (Chương 1546 - 1549)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.1/Pham.Nhan.Tu.Tien.-.T.p.267.Ch.ng.1546.-.1549.m4a'
    },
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
    }
];
