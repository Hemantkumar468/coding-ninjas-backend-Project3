// Note:  Please do not change the pre-written code
const mathmetic = require('./math')
// import the required module here


const Solution = () => {
    const nums = [1, 2, 3, 4, 5];
    // write your code here to Display the results of the calculations on the console.
    const total = mathmetic.sum(nums);
    const avg = mathmetic.mean(nums);

    console.log("Sum:", total);
    console.log("Mean:", avg);
};
Solution();
module.exports = Solution;
