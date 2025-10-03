// src/utils/asyncHandler.js

export const asyncHandler = (fn) => {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};



/*const asyncHandler =(fn)=> async (req,res, next)=> {
    try {
        await(req ,res , next)
        
    } catch (error) {
        res.status(err.code || 500).json({
            success:false,
            message : err.message
        })
        
    }
}
*/
