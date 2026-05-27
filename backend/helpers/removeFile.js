const fs = require('fs').promises;

let removeFile = async (path) => {
    let fileExists;
    try {
        await fs.access(path)
        fileExists = true;
    } catch (error) {
        fileExists = false;
    }
    if(fileExists){
        await fs.unlink(path);
    }
}

module.exports = removeFile;