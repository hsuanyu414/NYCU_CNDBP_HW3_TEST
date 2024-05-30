// given two json files, compare the coverage of the two files
// and return the difference in coverage

const fs = require('fs');

const compareCoverage = (oldFile, newFile) => {
    console.log(`Comparing ${oldFile} and ${newFile}`);
    var oldFileCoverage = 0, newFileCoverage = 0;
    try {
        const oldFileData = JSON.parse(fs.readFileSync(oldFile)); // old
        const newFileData = JSON.parse(fs.readFileSync(newFile)); // new
        oldFileCoverage = oldFileData.total.lines.pct;
        newFileCoverage = newFileData.total.lines.pct;
    }
    catch (err) {
        console.log('Error reading/pharsing file, consider it as 0% coverage decrease');
        return;
    }

    const coverageDifference = newFileCoverage - oldFileCoverage;
    if (coverageDifference > 0) {
        console.log(`Coverage increased by ${coverageDifference}%`);
    } else if (coverageDifference < 0) {
        console.log(`Coverage decreased by ${coverageDifference}%`);
        throw new Error('Coverage decreased');
    }
    else {
        console.log('Coverage remained the same');
    }
}

const raiseFailure = () => {
    console.log('usage: node compare_coverage.js <oldFile> <newFile>');
    process.exit(1);
}

process.argv.length === 4 ? compareCoverage(process.argv[2], process.argv[3]) : raiseFailure();


