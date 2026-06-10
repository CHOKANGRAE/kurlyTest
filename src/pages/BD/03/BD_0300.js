import React from 'react';
import {
  Button,
  Card,
  DatePicker,
  Form,
  Input,
  Radio,
  Select,
  Table,
  Col, 
  Row, 
  Space, 
  Typography,
} from 'antd';
import { DownloadOutlined, SearchOutlined } from '@ant-design/icons';
import DatePickers from '../../../components/datepickers/DatePickers';
import CommonTable from '../../../components/CommonTable';

function onChange(date, dateString) {}
function handleChange(value) {}

const BD_0300 = (props) => {
    const [value, setValue] = React.useState(1);
    const { Option } = Select;
    const onChange = e => {
        setValue(e.target.value);
    };
    const { Title } = Typography;

    const columns = [
        {
          title: '번호',
          dataIndex: 'num',
          key: 'name',
          fixed: 'left',
          width: 80,
        },
        {
          title: '정산일',
          dataIndex: 'day',
          key: 'day',
          width: 120,
          fixed: 'left',
        },
        {
          title: '결제사',
          dataIndex: 'company',
          key: 'company',
          fixed: 'left',
          width: 150,
        },
        {
          title: '결제수단',
          dataIndex: 'payCase',
          key: 'payCase',
          width: 120,
        },
        {
          title: '주문번호',
          dataIndex: 'orderNum',
          key: 'orderNum',
          width: 150,
        },
        {
          title: '거래번호',
          dataIndex: 'caseNum',
          key: 'caseNum',
          width: 150,
        },
        {
          title: '거래구분',
          dataIndex: 'orderCase',
          key: 'orderCase',
          width: 80,
        },
        {
          title: '승인번호',
          dataIndex: 'okNum',
          key: 'okNum',
          width: 150,
        },
        {
          title: '컬리 결제금액',
          dataIndex: 'payment1',
          key: 'payment1',
          align: 'right',
          width: 150,
        },
        {
          title: '결제사 결제금액',
          dataIndex: 'payment2',
          key: 'payment2',
          align: 'right',
          width: 150,
        },
      ];

      const data = [
        {
          key: '1',
          num: '1',
          day: '2021-07-01',
          company: '페이코',
          payCase: '신용카드',
          orderNum: '1587443776488',
          caseNum: 'tid123456788',
          orderCase: '승인',
          okNum: '2016100523595911',
          payment1: '100,000,000',
          payment2: '100,000,000',
        },
        {
          key: '2',
          num: '2',
          day: '2021-07-01',
          company: '페이코',
          payCase: '신용카드',
          orderNum: '1587443776488',
          caseNum: 'tid123456788',
          orderCase: '승인',
          okNum: '2016100523595911',
          payment1: '1,000',
          payment2: '1,000',
        },
        {
          key: '3',
          num: '3',
          day: '2021-07-01',
          company: '페이코',
          payCase: '신용카드',
          orderNum: '1587443776488',
          caseNum: 'tid123456788',
          orderCase: '승인',
          okNum: '2016100523595911',
          payment1: '100',
          payment2: '100',
        },
        {
          key: '4',
          num: '4',
          day: '2021-07-01',
          company: '페이코',
          payCase: '신용카드',
          orderNum: '1587443776488',
          caseNum: 'tid123456788',
          orderCase: '승인',
          okNum: '2016100523595911',
          payment1: '10',
          payment2: '10',
        },
        {
          key: '5',
          num: '5',
          day: '2021-07-01',
          company: '카카오페이 포인트',
          payCase: '신용카드',
          orderNum: '1587443776488',
          caseNum: 'tid123456788',
          orderCase: '승인',
          okNum: '2016100523595911',
          payment1: '1',
          payment2: '1',
        },
        {
          key: '6',
          num: '6',
          day: '2021-07-01',
          company: '페이코',
          payCase: '신용카드',
          orderNum: '1587443776488',
          caseNum: 'tid123456788',
          orderCase: '승인',
          okNum: '2016100523595911',
          payment1: '100,000,000',
          payment2: '100,000,000',
        },
        {
          key: '7',
          num: '7',
          day: '2021-07-01',
          company: '페이코',
          payCase: '신용카드',
          orderNum: '1587443776488',
          caseNum: 'tid123456788',
          orderCase: '승인',
          okNum: '2016100523595911',
          payment1: '100,000,000',
          payment2: '100,000,000',
        },
        {
          key: '8',
          num: '8',
          day: '2021-07-01',
          company: '페이코',
          payCase: '신용카드',
          orderNum: '1587443776488',
          caseNum: 'tid123456788',
          orderCase: '승인',
          okNum: '2016100523595911',
          payment1: '100,000,000',
          payment2: '100,000,000',
        },
        {
          key: '9',
          num: '9',
          day: '2021-07-01',
          company: '페이코',
          payCase: '신용카드',
          orderNum: '1587443776488',
          caseNum: 'tid123456788',
          orderCase: '승인',
          okNum: '2016100523595911',
          payment1: '100,000,000',
          payment2: '100,000,000',
        },
        {
          key: '10',
          num: '10',
          day: '2021-07-01',
          company: '페이코',
          payCase: '신용카드',
          orderNum: '1587443776488',
          caseNum: 'tid123456788',
          orderCase: '승인',
          okNum: '2016100523595911',
          payment1: '100,000,000',
          payment2: '100,000,000',
        },
      ];

    return(
        <div>
          <Form>
            <Card>
              <Row>
                <Col>
                  <Title level={2} className="sub-tit">조회조건</Title>
                </Col>
              </Row>
              <Row style={{marginBottom:20}}>
                <Col>
                  <Space>
                    <Form.Item label={'기준일'}>
                      <DatePickers></DatePickers>
                    </Form.Item>
                  </Space>
                </Col>
              </Row>
              <Row className="select-area">
                <Col style={{marginRight:30}}>
                  <Space>
                    <Form.Item label={'결제사/결제수단'}>
                      <Space>
                        <Select defaultValue="결제사 전체" onChange={handleChange} title="검색조건샌택">
                          <Option value="1">네이버페이</Option>
                          <Option value="2">다날</Option>
                          <Option value="3">스마일페이</Option>
                          <Option value="4">차이(CHAI)</Option>
                          <Option value="5">카카오페이</Option>
                          <Option value="6">토스</Option>
                          <Option value="7">토스페이먼츠</Option>
                          <Option value="8">페이코</Option>
                        </Select>
                      </Space>
                      <Space style={{marginLeft:14}}>
                        <Select defaultValue="결제수단 전체" onChange={handleChange} disabled title="검색조건샌택">
                            <Option value="1">신용카드</Option>
                            <Option value="2">네이버페이 포인트</Option>
                            <Option value="3">계좌이체</Option>
                            {/*결제사 클릭시 결제수단 생성
                            다날 - <Option value="1">휴대폰</Option>
                            스마일페이 - <Option value="1">신용카드</Option>
                            <Option value="2">스마일캐시</Option>
                            차이(CHAI) - <Option value="1">차이머니</Option>
                            카카오페이 - <Option value="1">신용카드</Option>
                            <Option value="2">계좌이체</Option>
                            <Option value="3">카카오페이 포인트</Option>
                            토스 - <Option value="1">신용카드</Option>
                            <Option value="2">토스머니</Option>
                            토스페이먼츠 - <Option value="1">신용카드</Option>
                            페이코 - <Option value="1">신용카드</Option>
                            <Option value="2">계좌이체</Option>
                            <Option value="3">페이코 포인트</Option>
                            <Option value="4">쿠폰</Option>*/}
                        </Select>
                      </Space>
                    </Form.Item>
                  </Space>
                </Col>
                <Col flex={'1'}>
                  <Space>
                    <Form.Item label={'구분'}>
                      <Radio.Group onChange={onChange} value={value}>
                        <Radio value={1}>전체</Radio>
                        <Radio value={2}>컬리에만 존재</Radio>
                        <Radio value={3}>결제시에만 존재</Radio>
                      </Radio.Group>
                    </Form.Item>
                  </Space>
                </Col>
                <Col style={{marginTop:35}}>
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
                tradeTitle={'정산일'}
                lookUpTitle={'조회일'}
                tradeDate={'2015-04-30'}
                lookupDate={'2020-03-20'}
                tableTitle={'정산대사 건별 내역조회'}
              >
                <Button
                  className="btn-down"
                  type="primary"
                  icon={<DownloadOutlined />}
                  onClick={() =>
                    confirm(
                      '요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “정산대사건별불일치내역_210701~210705_210705_01.csv“ 입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다',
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

export default BD_0300;
