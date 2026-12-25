const HTTP_STATUS_TEXT = require('./http_status_text')

const global_error_handler = (err,req,res,next)=>{
  if(err.statusText === HTTP_STATUS_TEXT.FAIL){
    const data = err.message
    if(typeof data === "string"){
      return res.status(err.statusCode||400).json({
        "status":err.statusText||'fail',
        "data": {message:data}
      })
    }else{
        return res.status(err.statusCode||400).json({
          "status":err.statusText||'fail',
          data
      })
    }
  }
  if(err.statusText === HTTP_STATUS_TEXT.ERROR){
    return res.status(err.statusCode||500).json({
      "status":err.statusText||'error',
      "message": err.message||'internal error'
    })
  }
  return res.status(500).json({
    "status": HTTP_STATUS_TEXT.ERROR,
    "message":'internal error'
  })
}

module.exports = global_error_handler