// Dữ liệu danh sách audio/podcast
const audioData = [
    {
        id: 'tap_355',
        title: 'Tập 355 (Chương 1985 - 1989)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.5/Pham.Nhan.Tu.Tien.-.T.p.355.Ch.ng.1985.-.1989.m4a'
    },
    {
        id: 'tap_356',
        title: 'Tập 356 (Chương 1990 - 1994)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.5/Pham.Nhan.Tu.Tien.-.T.p.356.Ch.ng.1990.-.1994.m4a'
    },
    {
        id: 'tap_357',
        title: 'Tập 357 (Chương 1995 - 1999)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.5/Pham.Nhan.Tu.Tien.-.T.p.357.Ch.ng.1995.-.1999.m4a'
    },
    {
        id: 'tap_358',
        title: 'Tập 358 (Chương 2000 - 2004)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.5/Pham.Nhan.Tu.Tien.-.T.p.358.Ch.ng.2000.-.2004.m4a'
    },
    {
        id: 'tap_359',
        title: 'Tập 359 (Chương 2005 - 2009)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.5/Pham.Nhan.Tu.Tien.-.T.p.359.Ch.ng.2005.-.2009.m4a'
    },
    {
        id: 'tap_360',
        title: 'Tập 360 (Chương 2010 - 2014)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.5/Pham.Nhan.Tu.Tien.-.T.p.360.Ch.ng.2010.-.2014.m4a'
    },
    {
        id: 'tap_361',
        title: 'Tập 361 (Chương 2015 - 2019)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.6/Pham.Nhan.Tu.Tien.-.T.p.361.Ch.ng.2015.-.2019.m4a'
    },
    {
        id: 'tap_362',
        title: 'Tập 362 (Chương 2020 - 2024)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.6/Pham.Nhan.Tu.Tien.-.T.p.362.Ch.ng.2020.-.2024.m4a'
    },
    {
        id: 'tap_363',
        title: 'Tập 363 (Chương 2025 - 2029)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.6/Pham.Nhan.Tu.Tien.-.T.p.363.Ch.ng.2025.-.2029.m4a'
    },
    {
        id: 'tap_364',
        title: 'Tập 364 (Chương 2030 - 2033)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.6/Pham.Nhan.Tu.Tien.-.T.p.364.Ch.ng.2030.-.2033.m4a'
    },
    {
        id: 'tap_365',
        title: 'Tập 365 (Chương 2034 - 2038)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.6/Pham.Nhan.Tu.Tien.-.T.p.365.Ch.ng.2034.-.2038.m4a'
    },
    {
        id: 'tap_366',
        title: 'Tập 366 (Chương 2039 - 2043)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.6/Pham.Nhan.Tu.Tien.-.T.p.366.Ch.ng.2039.-.2043.m4a'
    },
    {
        id: 'tap_367',
        title: 'Tập 367 (Chương 2044 - 2048)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.6/Pham.Nhan.Tu.Tien.-.T.p.367.Ch.ng.2044.-.2048.m4a'
    },
    {
        id: 'tap_368',
        title: 'Tập 368 (Chương 2049 - 2053)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.6/Pham.Nhan.Tu.Tien.-.T.p.368.Ch.ng.2049.-.2053.m4a'
    },
    {
        id: 'tap_369',
        title: 'Tập 369 (Chương 2054 - 2058)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.6/Pham.Nhan.Tu.Tien.-.T.p.369.Ch.ng.2054.-.2058.m4a'
    },
    {
        id: 'tap_370',
        title: 'Tập 370 (Chương 2059 - 2063)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.6/Pham.Nhan.Tu.Tien.-.T.p.370.Ch.ng.2059.-.2063.m4a'
    },
    {
        id: 'tap_371',
        title: 'Tập 371 (Chương 2064 - 2068)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.6/Pham.Nhan.Tu.Tien.-.T.p.371.Ch.ng.2064.-.2068.m4a'
    },
    {
        id: 'tap_372',
        title: 'Tập 372 (Chương 2069 - 2073)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.6/Pham.Nhan.Tu.Tien.-.T.p.372.Ch.ng.2069.-.2073.m4a'
    },
    {
        id: 'tap_373',
        title: 'Tập 373 (Chương 2074 - 2077)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.6/Pham.Nhan.Tu.Tien.-.T.p.373.Ch.ng.2074.-.2077.m4a'
    },
    {
        id: 'tap_374',
        title: 'Tập 374 (Chương 2078 - 2082)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.6/Pham.Nhan.Tu.Tien.-.T.p.374.Ch.ng.2078.-.2082.m4a'
    },
    {
        id: 'tap_375',
        title: 'Tập 375 (Chương 2083 - 2086)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.6/Pham.Nhan.Tu.Tien.-.T.p.375.Ch.ng.2083.-.2086.m4a'
    },
    {
        id: 'tap_376',
        title: 'Tập 376 (Chương 2087 - 2091)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.6/Pham.Nhan.Tu.Tien.-.T.p.376.Ch.ng.2087.-.2091.m4a'
    },
    {
        id: 'tap_377',
        title: 'Tập 377 (Chương 2092 - 2096)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.6/Pham.Nhan.Tu.Tien.-.T.p.377.Ch.ng.2092.-.2096.m4a'
    },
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
    }
];
