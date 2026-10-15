// Dữ liệu danh sách audio/podcast
const audioData = [
    {
        id: 'tap_338',
        title: 'Tập 338 (Chương 1900 - 1904)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.4/Pham.Nhan.Tu.Tien.-.T.p.338.Ch.ng.1900.-.1904.m4a'
    },
    {
        id: 'tap_339',
        title: 'Tập 339 (Chương 1905 - 1909)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.4/Pham.Nhan.Tu.Tien.-.T.p.339.Ch.ng.1905.-.1909.m4a'
    },
    {
        id: 'tap_340',
        title: 'Tập 340 (Chương 1910 - 1914)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.4/Pham.Nhan.Tu.Tien.-.T.p.340.Ch.ng.1910.-.1914.m4a'
    },
    {
        id: 'tap_341',
        title: 'Tập 341 (Chương 1915 - 1919)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.5/Pham.Nhan.Tu.Tien.-.T.p.341.Ch.ng.1915.-.1919.m4a'
    },
    {
        id: 'tap_342',
        title: 'Tập 342 (Chương 1920 - 1924)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.5/Pham.Nhan.Tu.Tien.-.T.p.342.Ch.ng.1920.-.1924.m4a'
    },
    {
        id: 'tap_343',
        title: 'Tập 343 (Chương 1925 - 1929)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.5/Pham.Nhan.Tu.Tien.-.T.p.343.Ch.ng.1925.-.1929.m4a'
    },
    {
        id: 'tap_344',
        title: 'Tập 344 (Chương 1930 - 1934)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.5/Pham.Nhan.Tu.Tien.-.T.p.344.Ch.ng.1930.-.1934.m4a'
    },
    {
        id: 'tap_345',
        title: 'Tập 345 (Chương 1935 - 1939)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.5/Pham.Nhan.Tu.Tien.-.T.p.345.Ch.ng.1935.-.1939.m4a'
    },
    {
        id: 'tap_346',
        title: 'Tập 346 (Chương 1940 - 1944)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.5/Pham.Nhan.Tu.Tien.-.T.p.346.Ch.ng.1940.-.1944.m4a'
    },
    {
        id: 'tap_347',
        title: 'Tập 347 (Chương 1945 - 1949)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.5/Pham.Nhan.Tu.Tien.-.T.p.347.Ch.ng.1945.-.1949.m4a'
    },
    {
        id: 'tap_348',
        title: 'Tập 348 (Chương 1950 - 1954)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.5/Pham.Nhan.Tu.Tien.-.T.p.348.Ch.ng.1950.-.1954.m4a'
    },
    {
        id: 'tap_349',
        title: 'Tập 349 (Chương 1955 - 1959)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.5/Pham.Nhan.Tu.Tien.-.T.p.349.Ch.ng.1955.-.1959.m4a'
    },
    {
        id: 'tap_350',
        title: 'Tập 350 (Chương 1960 - 1964)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.5/Pham.Nhan.Tu.Tien.-.T.p.350.Ch.ng.1960.-.1964.m4a'
    },
    {
        id: 'tap_351',
        title: 'Tập 351 (Chương 1965 - 1969)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.5/Pham.Nhan.Tu.Tien.-.T.p.351.Ch.ng.1965.-.1969.m4a'
    },
    {
        id: 'tap_352',
        title: 'Tập 352 (Chương 1970 - 1974)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.5/Pham.Nhan.Tu.Tien.-.T.p.352.Ch.ng.1970.-.1974.m4a'
    },
    {
        id: 'tap_353',
        title: 'Tập 353 (Chương 1975 - 1979)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.5/Pham.Nhan.Tu.Tien.-.T.p.353.Ch.ng.1975.-.1979.m4a'
    },
    {
        id: 'tap_354',
        title: 'Tập 354 (Chương 1980 - 1984)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.5/Pham.Nhan.Tu.Tien.-.T.p.354.Ch.ng.1980.-.1984.m4a'
    },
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
    }
];
