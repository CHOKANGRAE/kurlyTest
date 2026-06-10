import React from 'react';
import {
  Button,
  Card,
  DatePicker,
  Form,
  Table,
  Col, 
  Row, 
  Space, 
  Typography,
} from 'antd';
import { DownloadOutlined, SearchOutlined } from '@ant-design/icons';
import DatePickers from '../../../components/datepickers/DatePickers';
import CommonTable from '../../../components/CommonTable';

const CO_0100 = (props) => {
  const { Title } = Typography;

  const columns = [
    {
      title: '번호',
      dataIndex: 'index1',
      key: 'index1',
      fixed: 'left',
      width: 100,
    },
    {
      title: '적립',
      fixed: 'left',
      children: [
        {
          title: '주문',
          children: [
            {
              title: '건수',
              dataIndex: 'index2_1',
              key: 'index2_1',
              width: 100,
            },
            {
              title: '금액',
              dataIndex: 'index2_2',
              key: 'index2_2',
              align: 'right',
              width: 150,
            },
          ]
        },
        {
          title: '주문 외',
          children: [
            {
              title: '건수',
              dataIndex: 'index2_3',
              key: 'index2_3',
              width: 100,
            },
            {
              title: '금액',
              dataIndex: 'index2_4',
              key: 'index2_4',
              align: 'right',
              width: 150,
            },
          ]
        },
        {
          title: '소계',
          children: [
            {
              title: '건수',
              dataIndex: 'index2_5',
              key: 'index2_5',
              width: 100,
            },
            {
              title: '금액',
              dataIndex: 'index2_6',
              key: 'index2_6',
              align: 'right',
              width: 150,
            },
          ]
        },
      ]
    },
    {
      title: '사용',
      children: [
        {
          title: '주문',
          children: [
            {
              title: '건수',
              dataIndex: 'index3_1',
              key: 'index3_1',
              width: 100,
            },
            {
              title: '금액',
              dataIndex: 'index3_2',
              key: 'index3_2',
              align: 'right',
              width: 150,
            },
          ]
        },
        {
          title: '소계',
          children: [
            {
              title: '건수',
              dataIndex: 'index3_3',
              key: 'index3_3',
              width: 100,
            },
            {
              title: '금액',
              dataIndex: 'index3_4',
              key: 'index3_4',
              align: 'right',
              width: 150,
            },
          ]
        },
      ]
    },
    {
      title: '소멸',
      children: [
        {
          title: '유효기간',
          children: [
            {
              title: '건수',
              dataIndex: 'index4_1',
              key: 'index4_1',
              width: 100,
            },
            {
              title: '금액',
              dataIndex: 'index4_2',
              key: 'index4_2',
              align: 'right',
              width: 150,
            },
          ]
        },
        {
          title: '회원탈퇴',
          children: [
            {
              title: '건수',
              dataIndex: 'index4_3',
              key: 'index4_3',
              width: 100,
            },
            {
              title: '금액',
              dataIndex: 'index4_4',
              key: 'index4_4',
              align: 'right',
              width: 150,
            },
          ]
        },
        {
          title: '소계',
          children: [
            {
              title: '건수',
              dataIndex: 'index4_5',
              key: 'index4_5',
              width: 100,
            },
            {
              title: '금액',
              dataIndex: 'index4_6',
              key: 'index4_2',
              align: 'right',
              width: 150,
            },
          ]
        },
      ]
    },
    {
      title: '합계',
      children:[
        {
          title: '건수',
          key: 'index5_1',
          dataIndex: 'index5_1',
          key: 'index6',
          width: 100,
        },
        {
          title: '금액',
          key: 'index5_2',
          dataIndex: 'index5_2',
          align: 'right',
          width: 150,
        },
      ]
    },
    {
      title: '전일잔액',
      dataIndex: 'index6',
      key: 'index6',
      width: 150,
    },
    {
      title: '합산잔액',
      dataIndex: 'index7',
      key: 'index7',
      align: 'right',
      width: 150,
    },
  ];

  const data = [
    {
      key: '1',
      index1: '2021-07-01',
      index2_1: '789,123',
      index2_2: '111,000,000',
      index2_3: '111,111',
    index2_4: '111,000,000',
    index2_5: '100,000',
    index2_6: '123,456',
    index3_1: '100,000',
    index3_2: '123,456',
    index3_3: '100,000',
    index3_4: '123,456',
    index4_1: '100,000',
    index4_2: '123,456',
    index4_3: '100,000',
    index4_4: '123,456',
    index4_5: '100,000',
    index4_6: '123,456',
    index5_1: '100,000',
    index5_2: '123,456',
    index6: '100,000',
    index7: <button type="button" className="linkTxt" onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>123,456</button>,
    },
    {
      key: '2',
      index1: '2021-07-01',
      index2_1: '789,123',
      index2_2: '111,000,000',
      index2_3: '111,111',
    index2_4: '111,000,000',
    index2_5: '100,000',
    index2_6: '123,456',
    index3_1: '100,000',
    index3_2: '123,456',
    index3_3: '100,000',
    index3_4: '123,456',
    index4_1: '100,000',
    index4_2: '123,456',
    index4_3: '100,000',
    index4_4: '123,456',
    index4_5: '100,000',
    index4_6: '123,456',
    index5_1: '100,000',
    index5_2: '123,456',
    index6: '100,000',
    index7: <button type="button" className="linkTxt" onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>123,456</button>,
    },
  ];

  return (
    <div>
      <Form>
        <Card>
          <Row>
            <Col>
              <Title level={2} className="sub-tit">조회조건</Title>
            </Col>
          </Row>
          <Row>
            <Col flex={'auto'}>
                <Form.Item label={'기준일'} style={{ marginRight: 22 }}>
                    <DatePickers></DatePickers>
                </Form.Item>
            </Col>
            <Col style={{ marginTop: 31 }}>
              <Space>
                <Button type="default">선택 초기화</Button>
                <Button type="primary" icon={<SearchOutlined />}>
                  조회
                </Button>
              </Space>
            </Col>
          </Row>
        </Card>
      </Form>

      <Card className="table-area">
        <CommonTable
          columns={columns}
          data={data}
          showDate
          unit
          tradeTitle={'조회일'}
          lookUpTitle={'조회일시'}
          tradeDate={'2015-04-30 ~ 2021-07-03'}
          lookupDate={'2020-03-20 20:44:00'}
          tableTitle={'적립금 내역조회'}
        >
        <Button
          className="btn-down"
          type="primary"
          icon={<DownloadOutlined />}
          onClick={() =>
            confirm(
              '요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',
              )
          }
        >
          액셀 다운로드
        </Button>
        </CommonTable>
      </Card>
    </div>
  );
};

export default CO_0100;
