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

const SY_0103 = (props) => {
  const { Title } = Typography;

  return (
    <div className="popup3">
      <Card className={'ant-card'}>
        <Title level={2}>권한그룹 등록/수정</Title>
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
          <Descriptions.Item label="이름">
              홍길동
          </Descriptions.Item>
          <Descriptions.Item label="현재 접근권한 그룹">
              <ul className="btnDel-1">
                  <li>
                      Master
                      <Button type="default"><span className="hide">삭제</span></Button>
                  </li>
                  <li>
                      FA 관리자
                      <Button type="default"><span className="hide">삭제</span></Button>
                  </li>
              </ul>
          </Descriptions.Item>
          <Descriptions.Item label="추가할 접근권한 그룹">
            <Space><Select ant-select /> <Button type="default">추가</Button></Space>
          </Descriptions.Item>
          </Descriptions>
        <div className="center-buttons">
          <Space>
            <Button type="primary">
              확인
            </Button>
            <Button>취소</Button>
          </Space>
        </div>
      </Card>
    </div>
  );
};

export default SY_0103;
