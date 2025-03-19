import request from '@/utils/request'

export default {
  //医院列表
    getHospList(page,limit,searchObj) {
      return request({
          url: `/admin/hosp/hospital/list/${page}/${limit}`,
          method: 'get',
          params:searchObj
      })
    },
    //根据dictCode查询子节点,   dictCode:Province，Hostype等
    findByDictCode(dictCode){
      return request({
        url: `/admin/cmn/dict/findByDictCode/${dictCode}`,
        method: 'get'
      })
    },
    //根据省查询下面的市区
    findChildById(parent_id){
      return request({
        url: `/admin/cmn/dict/findChildData/${parent_id}`,
        method: 'get'
      })
    },
    //更新医院的上线状态
    updateStatus(id,status){
      return request({
        url: `/admin/hosp/hospital/updateHospStatus/${id}/${status}`,
        method: 'get'
      })
    },
    //查看医院详情信息
    getHospDetileById(id){
      return request({
        url: `/admin/hosp/hospital/showHospDetail/${id}`,
        method: 'get'
      })
    },
    //查看医院科室
    getDeptByHoscode(hoscode){
      return request({
        url: `/admin/hosp/department/getDeptList/${hoscode}`,
        method: 'get'
      })
    },
    //查询预约规则 排班日期
    getScheduleRule(page, limit, hoscode, depcode) {
      return request({
       url: `/admin/hosp/schedule/getScheduleRule/${page}/${limit}/${hoscode}/${depcode}`,
       method: 'get'
      })
    },
    //查询排班详情
    getScheduleDetail(hoscode,depcode,workDate) {
      return request ({
        url: `/admin/hosp/schedule/getScheduleDetail/${hoscode}/${depcode}/${workDate}`,
        method: 'get'
      })
    }


  
}


