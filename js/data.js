// Dữ liệu danh sách audio/podcast
const audioData = [
    {
        id: 'tap_319',
        title: 'Tập 319 (Chương 1804 - 1807)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.319.Ch.ng.1804.-.1807.m4a'
    },
    {
        id: 'tap_320',
        title: 'Tập 320 (Chương 1808 - 1811)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.320.Ch.ng.1808.-.1811.m4a'
    },
    {
        id: 'tap_321',
        title: 'Tập 321 (Chương 1812 - 1816)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.4/Pham.Nhan.Tu.Tien.-.T.p.321.Ch.ng.1812.-.1816.m4a'
    },
    {
        id: 'tap_322',
        title: 'Tập 322 (Chương 1817 - 1821)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.4/Pham.Nhan.Tu.Tien.-.T.p.322.Ch.ng.1817.-.1821.m4a'
    },
    {
        id: 'tap_323',
        title: 'Tập 323 (Chương 1822 - 1827)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.4/Pham.Nhan.Tu.Tien.-.T.p.323.Ch.ng.1822.-.1827.m4a'
    },
    {
        id: 'tap_324',
        title: 'Tập 324 (Chương 1828 - 1832)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.4/Pham.Nhan.Tu.Tien.-.T.p.324.Ch.ng.1828.-.1832.m4a'
    },
    {
        id: 'tap_325',
        title: 'Tập 325 (Chương 1833 - 1838)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.4/Pham.Nhan.Tu.Tien.-.T.p.325.Ch.ng.1833.-.1838.m4a'
    },
    {
        id: 'tap_326',
        title: 'Tập 326 (Chương 1839 - 1843)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.4/Pham.Nhan.Tu.Tien.-.T.p.326.Ch.ng.1839.-.1843.m4a'
    },
    {
        id: 'tap_327',
        title: 'Tập 327 (Chương 1844 - 1848)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.4/Pham.Nhan.Tu.Tien.-.T.p.327.Ch.ng.1844.-.1848.m4a'
    },
    {
        id: 'tap_328',
        title: 'Tập 328 (Chương 1849 - 1853)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.4/Pham.Nhan.Tu.Tien.-.T.p.328.Ch.ng.1849.-.1853.m4a'
    },
    {
        id: 'tap_329',
        title: 'Tập 329 (Chương 1854 - 1858)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.4/Pham.Nhan.Tu.Tien.-.T.p.329.Ch.ng.1854.-.1858.m4a'
    },
    {
        id: 'tap_330',
        title: 'Tập 330 (Chương 1859 - 1863)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.4/Pham.Nhan.Tu.Tien.-.T.p.330.Ch.ng.1859.-.1863.m4a'
    },
    {
        id: 'tap_331',
        title: 'Tập 331 (Chương 1864 - 1868)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.4/Pham.Nhan.Tu.Tien.-.T.p.331.Ch.ng.1864.-.1868.m4a'
    },
    {
        id: 'tap_332',
        title: 'Tập 332 (Chương 1869 - 1873)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.4/Pham.Nhan.Tu.Tien.-.T.p.332.Ch.ng.1869.-.1873.m4a'
    },
    {
        id: 'tap_333',
        title: 'Tập 333 (Chương 1874 - 1879)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.4/Pham.Nhan.Tu.Tien.-.T.p.333.Ch.ng.1874.-.1879.m4a'
    },
    {
        id: 'tap_334',
        title: 'Tập 334 (Chương 1880 - 1884)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.4/Pham.Nhan.Tu.Tien.-.T.p.334.Ch.ng.1880.-.1884.m4a'
    },
    {
        id: 'tap_335',
        title: 'Tập 335 (Chương 1885 - 1889)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.4/Pham.Nhan.Tu.Tien.-.T.p.335.Ch.ng.1885.-.1889.m4a'
    },
    {
        id: 'tap_336',
        title: 'Tập 336 (Chương 1890 - 1894)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.4/Pham.Nhan.Tu.Tien.-.T.p.336.Ch.ng.1890.-.1894.m4a'
    },
    {
        id: 'tap_337',
        title: 'Tập 337 (Chương 1895 - 1899)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.4/Pham.Nhan.Tu.Tien.-.T.p.337.Ch.ng.1895.-.1899.m4a'
    },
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
    }
];
