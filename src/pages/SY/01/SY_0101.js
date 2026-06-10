import React from 'react';
import { Card, Descriptions, Input, Select, Space, Typography } from 'antd';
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

const SY_0101 = (props) => {
  const { Title } = Typography;

  return (
    <Card className={'ant-card'}>
      <Title level={2}>검색조건</Title>
      <Descriptions
        className="select-area clear"
        bordered
        column={1}
        labelStyle={descriptionLabelStyle}
        contentStyle={descriptionContentStyle}
      >
        <Descriptions.Item label="사용자 ID">
          <Input
            className="ant-description-input"
            placeholder={'최소 6자 ~ 최대 20자 (영문, 숫자, 특수문자 가능)'}
          />
        </Descriptions.Item>
        <Descriptions.Item label="비밀번호">
          <Input
            className="ant-description-input"
            placeholder={'초기 비밀번호 자동생성'}
          />
        </Descriptions.Item>
        <Descriptions.Item label="이름">
          <Input className="ant-description-input"/>
        </Descriptions.Item>
        <Descriptions.Item label="접근권한 그룹">
          <Input
            className="ant-description-input mr30"
          />
          <Button className="ant-button-small" size={'small'} onClick={() => window.open('SY_0103','권한 그룹 등록/수정','width=800, height=600, left=200, top=200')}>
            등록<span className="hide">권한 그룹 등록/수정 (새 창 열림)</span>
          </Button>
        </Descriptions.Item>
        <Descriptions.Item label="e-mail">
          <Input className="ant-description-input" /> @ <Select ant-select />
        </Descriptions.Item>
        <Descriptions.Item label="slack 계정ID">
          <Input className="ant-description-input" /> @ <Select ant-select/>
          <Checkbox className="ant-checkbox-text ml20"/>
          e-mail 계정과 동일
        </Descriptions.Item>
        <Descriptions.Item label="알람 수신설정">
          <Checkbox className="ant-checkbox-text" />
          운영 알람
          <Checkbox className="ant-checkbox-text ml30"/>
          시스템 오류 알람
        </Descriptions.Item>
        <Descriptions.Item label="알람 수신채널">
        <Checkbox className="ant-checkbox-text" />
          Slack
        <Checkbox className="ant-checkbox-text ml50"/>
          e-mail
        </Descriptions.Item>
        <Descriptions.Item label="사용기간">
          <DatePickers />
          <Checkbox className="ant-checkbox-text" style={{ marginLeft: 20 }} />
          기간무제한
        </Descriptions.Item>
      </Descriptions>
      <div className="center-buttons">
        <Space>
          <Button style={{ color: 'white', backgroundColor: '#5f0080' }}>
            사용자등록
          </Button>
          <Button>취소</Button>
        </Space>
      </div>
    </Card>
  );
};

export default SY_0101;
