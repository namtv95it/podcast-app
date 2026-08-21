// Dữ liệu danh sách audio/podcast
const audioData = [
    {
        id: 'tap_300',
        title: 'Tập 300 (Chương 1709 - 1713)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v1.0.2/Pham.Nhan.Tu.Tien.-.T.p.300.Ch.ng.1709.-.1713.m4a'
    },
    {
        id: 'tap_301',
        title: 'Tập 301 (Chương 1714 - 1718)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.301.Ch.ng.1714.-.1718.m4a'
    },
    {
        id: 'tap_302',
        title: 'Tập 302 (Chương 1719 - 1723)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.302.Ch.ng.1719.-.1723.m4a'
    },
    {
        id: 'tap_303',
        title: 'Tập 303 (Chương 1724 - 1728)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.303.Ch.ng.1724.-.1728.m4a'
    },
    {
        id: 'tap_304',
        title: 'Tập 304 (Chương 1729 - 1733)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.304.Ch.ng.1729.-.1733.m4a'
    },
    {
        id: 'tap_305',
        title: 'Tập 305 (Chương 1734 - 1738)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.305.Ch.ng.1734.-.1738.m4a'
    },
    {
        id: 'tap_306',
        title: 'Tập 306 (Chương 1739 - 1743)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.306.Ch.ng.1739.-.1743.m4a'
    },
    {
        id: 'tap_307',
        title: 'Tập 307 (Chương 1744 - 1748)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.307.Ch.ng.1744.-.1748.m4a'
    },
    {
        id: 'tap_308',
        title: 'Tập 308 (Chương 1749 - 1753)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.308.Ch.ng.1749.-.1753.m4a'
    },
    {
        id: 'tap_309',
        title: 'Tập 309 (Chương 1754 - 1759)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.309.Ch.ng.1754.-.1759.m4a'
    },
    {
        id: 'tap_310',
        title: 'Tập 310 (Chương 1760 - 1764)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.310.Ch.ng.1760.-.1764.m4a'
    },
    {
        id: 'tap_311',
        title: 'Tập 311 (Chương 1765 - 1769)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.311.Ch.ng.1765.-.1769.m4a'
    },
    {
        id: 'tap_312',
        title: 'Tập 312 (Chương 1770 - 1774)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.312.Ch.ng.1770.-.1774.m4a'
    },
    {
        id: 'tap_313',
        title: 'Tập 313 (Chương 1775 - 1778)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.313.Ch.ng.1775.-.1778.m4a'
    },
    {
        id: 'tap_314',
        title: 'Tập 314 (Chương 1779 - 1783)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.314.Ch.ng.1779.-.1783.m4a'
    },
    {
        id: 'tap_315',
        title: 'Tập 315 (Chương 1784 - 1788)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.315.Ch.ng.1784.-.1788.m4a'
    },
    {
        id: 'tap_316',
        title: 'Tập 316 (Chương 1789 - 1793)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.316.Ch.ng.1789.-.1793.m4a'
    },
    {
        id: 'tap_317',
        title: 'Tập 317 (Chương 1794 - 1798)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.317.Ch.ng.1794.-.1798.m4a'
    },
    {
        id: 'tap_318',
        title: 'Tập 318 (Chương 1799 - 1803)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.318.Ch.ng.1799.-.1803.m4a'
    },
    {
        id: 'tap_319',
        title: 'Tập 319 (Chương 1804 - 1807)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.319.Ch.ng.1804.-.1807.m4a'
    },
    {
        id: 'tap_320',
        title: 'Tập 320 (Chương 1808 - 1811)',
        src: 'https://github.com/namtv95it/podcast-app/releases/download/v.1.0.3/Pham.Nhan.Tu.Tien.-.T.p.320.Ch.ng.1808.-.1811.m4a'
    }
];
