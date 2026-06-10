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

const SY_0104 = (props) => {
  return (
    <Card className={'ant-card'}>
      <h2>사용자 정보 수정</h2>
      <Descriptions
        className="select-area clear"
        bordered
        column={1}
        labelStyle={descriptionLabelStyle}
        contentStyle={descriptionContentStyle}
      >
        <Descriptions.Item label="사용자 ID">asdas12</Descriptions.Item>
        <Descriptions.Item label="비밀번호">
          <div className="align-center">
            asdasd1212121paswword
            <Button className="mgl-20" onClick={() => window.open('MB_0103', '비밀번호 변경 > 회원', 'width=500, height=500, left=200, top=200')}>비밀번호 변경</Button>
          </div>
        </Descriptions.Item>
        <Descriptions.Item label="이름">무야호</Descriptions.Item>
        <Descriptions.Item label="접근권한 그룹">FA팀 일반</Descriptions.Item>
        <Descriptions.Item label="slack 계정ID">
          <Input className="ant-description-input" /> @ <Select ant-select />
        </Descriptions.Item>
        <Descriptions.Item label="e-mail">
          <Input className="ant-description-input" /> @ <Select ant-select />
          <Checkbox className="ant-checkbox-text" style={{ marginLeft: 18 }} />
          slack 계정과 동일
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
          
          2017-03-05 ~ 2017-03-05
        </Descriptions.Item>
      </Descriptions>
      <div className="center-buttons">
        <Button type={'primary'}>수정</Button>
        <Button className="mgl-10">취소</Button>
      </div>
    </Card>
  );
};

export default SY_0104;
