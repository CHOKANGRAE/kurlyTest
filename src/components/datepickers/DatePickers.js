import { DatePicker } from 'antd'
import React from 'react'


const DatePickers = () => {


  return(
    <>
    <DatePicker style={{ marginTop: 0}} title={'시작일 입력예시 예)2021-07-03'} placeholder={'2021-07-03'}/> ~ <DatePicker style={{ marginTop: 0}} title={'종료일 입력예시 예)2021-07-03'} placeholder={'2021-07-03'}/>
    </>
  )
}

export default DatePickers