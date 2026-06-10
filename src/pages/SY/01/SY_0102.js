import React from 'react';
import { Card, Descriptions, Input, Select } from 'antd';
import { DatePicker } from 'antd';
import { Radio } from 'antd';
import { Button } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { DownloadOutlined } from '@ant-design/icons';
import { Table } from 'antd';
import {
  descriptionContentStyle,
  descriptionLabelStyle,
} from '../../../assets/style/ObjectStyle';
import Checkbox from 'antd/lib/checkbox/Checkbox';
import DatePickers from '../../../components/datepickers/DatePickers';

const SY_0102 = (props) => {

  return (
    <Card className={'ant-card'}>
      <h2>사용자 정보 수정 (관리자)</h2>
      <Descriptions
        className="select-area clear"
        bordered
        column={1}
        labelStyle={descriptionLabelStyle}
        contentStyle={descriptionContentStyle}
      >
        <Descriptions.Item label="사용자 ID">
          asdas12
        </Descriptions.Item>
        <Descriptions.Item label="비밀번호" >
          <div className="align-center">
          asdasd1212121paswword
          <Button className='mgl-20' onClick={() => confirm('비밀번호를 초기화 하시겠습니까?')}>초기화</Button>
          </div>
        </Descriptions.Item>
        <Descriptions.Item label="이름">
          <Input className="ant-description-input" />
        </Descriptions.Item>
        <Descriptions.Item label="접근권한 그룹">
          <div className="align-center">
          <span style={{ width: 300}}>일반</span>
          <Button className="ant-button mgl-20" size={'small'} onClick={() => window.open('SY_0103','권한 그룹 등록/수정','width=800, height=600')}>
            권한그룹 수정<span className="hide">해당 페이지로 가기 (새 창 열림)</span>
          </Button>
          </div>
        </Descriptions.Item>
        <Descriptions.Item label="e-mail">
          <Input className="ant-description-input" /> @ <Select ant-select />
        </Descriptions.Item>
        <Descriptions.Item label="slack 계정ID">
          <Input className="ant-description-input" /> @ <Select ant-select />
          <Checkbox className="ant-checkbox-text" style={{ marginLeft: 18 }} />
          e-mail 계정과 동일
        </Descriptions.Item>
        <Descriptions.Item label="알람 수신설정">
          <Checkbox className="ant-checkbox-text" />
          운영 알람
          <Checkbox className="ant-checkbox-text" style={{ marginLeft: 30 }} />
          시스템 오류 알람
        </Descriptions.Item>
        <Descriptions.Item label="알람 수신채널">
          <Checkbox className="ant-checkbox-text" />
          Slack
          <Checkbox className="ant-checkbox-text" style={{ marginLeft: 50 }} />
          e-mail
        </Descriptions.Item>
        <Descriptions.Item label="사용기간">
          <DatePickers />
          <Checkbox className="ant-checkbox-text" style={{ marginLeft: 20 }} />
          기간무제한
        </Descriptions.Item>
      </Descriptions>
      <div className="center-buttons">
        <Button  type={'primary'}>
          수정
        </Button>
        <Button className="mgl-10">취소</Button>
      </div>
    </Card>
  );
};

export default SY_0102;
