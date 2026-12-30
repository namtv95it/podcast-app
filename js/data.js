// Dữ liệu danh sách audio/podcast
const audioData = [
    {
        id: 'tap_378',
        title: 'Tập 378 (Chương 2097 - 2101)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.6/Pham.Nhan.Tu.Tien.-.T.p.378.Ch.ng.2097.-.2101.m4a'
    },
    {
        id: 'tap_379',
        title: 'Tập 379 (Chương 2102 - 2106)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.6/Pham.Nhan.Tu.Tien.-.T.p.379.Ch.ng.2102.-.2106.m4a'
    },
    {
        id: 'tap_380',
        title: 'Tập 380 (Chương 2107 - 2111)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.6/Pham.Nhan.Tu.Tien.-.T.p.380.Ch.ng.2107.-.2111.m4a'
    },
    {
        id: 'tap_381',
        title: 'Tập 381 (Chương 2112 - 2115)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.7/Pham.Nhan.Tu.Tien.-.T.p.381.Ch.ng.2112.-.2115.m4a'
    },
    {
        id: 'tap_382',
        title: 'Tập 382 (Chương 2116 - 2119)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.7/Pham.Nhan.Tu.Tien.-.T.p.382.Ch.ng.2116.-.2119.m4a'
    },
    {
        id: 'tap_383',
        title: 'Tập 383 (Chương 2120 - 2124)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.7/Pham.Nhan.Tu.Tien.-.T.p.383.Ch.ng.2120.-.2124.m4a'
    },
    {
        id: 'tap_384',
        title: 'Tập 384 (Chương 2125 - 2129)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.7/Pham.Nhan.Tu.Tien.-.T.p.384.Ch.ng.2125.-.2129.m4a'
    },
    {
        id: 'tap_385',
        title: 'Tập 385 (Chương 2129 - 2134)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.7/Pham.Nhan.Tu.Tien.-.T.p.385.Ch.ng.2129.-.2134.m4a'
    },
    {
        id: 'tap_386',
        title: 'Tập 386 (Chương 2135 - 2139)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.7/Pham.Nhan.Tu.Tien.-.T.p.386.Ch.ng.2135.-.2139.m4a'
    },
    {
        id: 'tap_387',
        title: 'Tập 387 (Chương 2140 - 2144)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.7/Pham.Nhan.Tu.Tien.-.T.p.387.Ch.ng.2140.-.2144.m4a'
    },
    {
        id: 'tap_388',
        title: 'Tập 388 (Chương 2145 - 2149)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.7/Pham.Nhan.Tu.Tien.-.T.p.388.Ch.ng.2145.-.2149.m4a'
    },
    {
        id: 'tap_389',
        title: 'Tập 389 (Chương 2150 - 2154)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.7/Pham.Nhan.Tu.Tien.-.T.p.389.Ch.ng.2150.-.2154.m4a'
    },
    {
        id: 'tap_390',
        title: 'Tập 390 (Chương 2155 - 2159)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.7/Pham.Nhan.Tu.Tien.-.T.p.390.Ch.ng.2155.-.2159.m4a'
    },
    {
        id: 'tap_391',
        title: 'Tập 391 (Chương 2160 - 2163)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.7/Pham.Nhan.Tu.Tien.-.T.p.391.Ch.ng.2160.-.2163.m4a'
    },
    {
        id: 'tap_392',
        title: 'Tập 392 (Chương 2164 - 2168)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.7/Pham.Nhan.Tu.Tien.-.T.p.392.Ch.ng.2164.-.2168.m4a'
    },
    {
        id: 'tap_393',
        title: 'Tập 393 (Chương 2169 - 2172)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.7/Pham.Nhan.Tu.Tien.-.T.p.393.Ch.ng.2169.-.2172.m4a'
    },
    {
        id: 'tap_394',
        title: 'Tập 394 (Chương 2173 - 2177)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.7/Pham.Nhan.Tu.Tien.-.T.p.394.Ch.ng.2173.-.2177.m4a'
    },
    {
        id: 'tap_395',
        title: 'Tập 395 (Chương 2178 - 2182)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.7/Pham.Nhan.Tu.Tien.-.T.p.395.Ch.ng.2178.-.2182.m4a'
    },
    {
        id: 'tap_396',
        title: 'Tập 396 (Chương 2182 - 2187)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.7/Pham.Nhan.Tu.Tien.-.T.p.396.Ch.ng.2182.-.2187.m4a'
    },
    {
        id: 'tap_397',
        title: 'Tập 397 (Chương 2188 - 2192)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.7/Pham.Nhan.Tu.Tien.-.T.p.397.Ch.ng.2188.-.2192.m4a'
    },
    {
        id: 'tap_398',
        title: 'Tập 398 (Chương 2193 - 2197)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.7/Pham.Nhan.Tu.Tien.-.T.p.398.Ch.ng.2193.-.2197.m4a'
    },
    {
        id: 'tap_399',
        title: 'Tập 399 (Chương 2198 - 2202)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.7/Pham.Nhan.Tu.Tien.-.T.p.399.Ch.ng.2198.-.2202.m4a'
    },
    {
        id: 'tap_400',
        title: 'Tập 400 (Chương 2203 - 2207)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.7/Pham.Nhan.Tu.Tien.-.T.p.400.Ch.ng.2203.-.2207.m4a'
    }
];
