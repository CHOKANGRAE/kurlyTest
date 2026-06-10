import React from 'react';
import {
  Button,
  Card,
  DatePicker,
  Form,
  Input,
  Table,
  Col, 
  Row, 
  Space, 
  Typography,
} from 'antd';
import { DownloadOutlined, SearchOutlined } from '@ant-design/icons';
import DatePickers from '../../../components/datepickers/DatePickers';
import CommonTable from '../../../components/CommonTable';

const CO_0103 = (props) => {
  const { Title } = Typography;

  const columns = [
    {
      title: '일자',
      dataIndex: 'index1',
      key: 'index1',
      fixed: 'left',
      width: 200,
    },
    {
      title: '발행',
      children:[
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
      title: '사용',
      children:[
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
      title: '소멸',
      children:[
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
      title: 'raw DB 다운로드',
      children:[
        {
          title: '쿠폰ID 기준',
          dataIndex: 'index5_1',
          key: 'index5_1',
          width: 200,
        },
        {
          title: '상품정보 포함',
          dataIndex: 'index5_2',
          key: 'index5_2',
          width: 200,
        },
      ]
    },
  ];

  const data = [
    {
      key: '1',
      index1: '2021-07-01 ~ 2021-07-01',
      index2_1: '789,123',
      index2_2: '111,000,000',
      index3_1: '111,111',
    index3_2: '111,000,000',
    index4_1: '100,000',
    index4_2: '123,456',
    index5_1: <Button className="btn-down" type="primary" icon={<DownloadOutlined />} onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>액셀 다운로드</Button>,
    index5_2: <Button className="btn-down" type="primary" icon={<DownloadOutlined />} onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>액셀 다운로드</Button>,
    },
    {
      key: '2',
      index1: '2021-07-01 ~ 2021-07-01',
      index2_1: '789,123',
      index2_2: '111,000,000',
      index3_1: '111,111',
    index3_2: '111,000,000',
    index4_1: '100,000',
    index4_2: '123,456',
    index5_1: <Button className="btn-down" type="primary" icon={<DownloadOutlined />} onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>액셀 다운로드</Button>,
    index5_2: <Button className="btn-down" type="primary" icon={<DownloadOutlined />} onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>액셀 다운로드</Button>,
    },
    {
      key: '3',
      index1: '2021-07-01 ~ 2021-07-01',
      index2_1: '789,123',
      index2_2: '111,000,000',
      index3_1: '111,111',
    index3_2: '111,000,000',
    index4_1: '100,000',
    index4_2: '123,456',
    index5_1: <Button className="btn-down" type="primary" icon={<DownloadOutlined />} onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>액셀 다운로드</Button>,
    index5_2: <Button className="btn-down" type="primary" icon={<DownloadOutlined />} onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>액셀 다운로드</Button>,
    },
    {
      key: '4',
      index1: '2021-07-01 ~ 2021-07-01',
      index2_1: '789,123',
      index2_2: '111,000,000',
      index3_1: '111,111',
    index3_2: '111,000,000',
    index4_1: '100,000',
    index4_2: '123,456',
    index5_1: <Button className="btn-down" type="primary" icon={<DownloadOutlined />} onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>액셀 다운로드</Button>,
    index5_2: <Button className="btn-down" type="primary" icon={<DownloadOutlined />} onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>액셀 다운로드</Button>,
    },
    {
      key: '5',
      index1: '2021-07-01 ~ 2021-07-01',
      index2_1: '789,123',
      index2_2: '111,000,000',
      index3_1: '111,111',
    index3_2: '111,000,000',
    index4_1: '100,000',
    index4_2: '123,456',
    index5_1: <Button className="btn-down" type="primary" icon={<DownloadOutlined />} onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>액셀 다운로드</Button>,
    index5_2: <Button className="btn-down" type="primary" icon={<DownloadOutlined />} onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>액셀 다운로드</Button>,
    },
    {
      key: '6',
      index1: '2021-07-01 ~ 2021-07-01',
      index2_1: '789,123',
      index2_2: '111,000,000',
      index3_1: '111,111',
    index3_2: '111,000,000',
    index4_1: '100,000',
    index4_2: '123,456',
    index5_1: <Button className="btn-down" type="primary" icon={<DownloadOutlined />} onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>액셀 다운로드</Button>,
    index5_2: <Button className="btn-down" type="primary" icon={<DownloadOutlined />} onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>액셀 다운로드</Button>,
    },
    {
      key: '7',
      index1: '2021-07-01 ~ 2021-07-01',
      index2_1: '789,123',
      index2_2: '111,000,000',
      index3_1: '111,111',
    index3_2: '111,000,000',
    index4_1: '100,000',
    index4_2: '123,456',
    index5_1: <Button className="btn-down" type="primary" icon={<DownloadOutlined />} onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>액셀 다운로드</Button>,
    index5_2: <Button className="btn-down" type="primary" icon={<DownloadOutlined />} onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>액셀 다운로드</Button>,
    },
    {
      key: '8',
      index1: '2021-07-01 ~ 2021-07-01',
      index2_1: '789,123',
      index2_2: '111,000,000',
      index3_1: '111,111',
    index3_2: '111,000,000',
    index4_1: '100,000',
    index4_2: '123,456',
    index5_1: <Button className="btn-down" type="primary" icon={<DownloadOutlined />} onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>액셀 다운로드</Button>,
    index5_2: <Button className="btn-down" type="primary" icon={<DownloadOutlined />} onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>액셀 다운로드</Button>,
    },
    {
      key: '9',
      index1: '2021-07-01 ~ 2021-07-01',
      index2_1: '789,123',
      index2_2: '111,000,000',
      index3_1: '111,111',
    index3_2: '111,000,000',
    index4_1: '100,000',
    index4_2: '123,456',
    index5_1: <Button className="btn-down" type="primary" icon={<DownloadOutlined />} onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>액셀 다운로드</Button>,
    index5_2: <Button className="btn-down" type="primary" icon={<DownloadOutlined />} onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>액셀 다운로드</Button>,
    },
    {
      key: '10',
      index1: '2021-07-01 ~ 2021-07-01',
      index2_1: '789,123',
      index2_2: '111,000,000',
      index3_1: '111,111',
    index3_2: '111,000,000',
    index4_1: '100,000',
    index4_2: '123,456',
    index5_1: <Button className="btn-down" type="primary" icon={<DownloadOutlined />} onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>액셀 다운로드</Button>,
    index5_2: <Button className="btn-down" type="primary" icon={<DownloadOutlined />} onClick={() => confirm('요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',)}>액셀 다운로드</Button>,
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
          tableTitle={'쿠폰 내역조회'}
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

export default CO_0103;
