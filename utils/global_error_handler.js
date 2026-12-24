const HTTP_STATUS_TEXT = require('./http_status_text')

const global_error_handler = (err,req,res,next)=>{
  if(err.statusText === HTTP_STATUS_TEXT.FAIL){
    return res.status(err.statusCode||404).json({
      "status":err.statusText||'fail',
      "data": {message:err.message||'failed to make this action'}
    }
    )
  }
  if(err.statusText === HTTP_STATUS_TEXT.ERROR){
    return res.status(err.statusCode||500).json({
      "status":err.statusText||'error',
      "message": err.message||'internal error'
    })
  }
  res.status(500).json({
    "status":HTTP_STATUS_TEXT.ERROR,
    "message":'internal error'
  })
}

module.exports = global_error_handler