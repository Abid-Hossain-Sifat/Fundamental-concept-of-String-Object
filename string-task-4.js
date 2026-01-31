let XY = 'Xylophone and extra excitement are expected at Xmas. Max and Alex are excited about the upcoming exhibition. Extra examples of X-ray experiments exist in the lab. Mix up the exercises and explain the complex examples clearly.'

if (XY.includes('x')){
    // console.log (XY);
    XY = XY.replaceAll('x', 'y');
    // console.log (XY)
    if (XY.includes('X')){
        // console.log (XY);
        XY = XY.replaceAll('X', 'Y');
        // console.log (XY);
    }
}
console.log (XY);