import React from 'react';
import {
  Button,
  Card,
  DatePicker,
  Form,
  Input,
  Select,
  Table,
  Col, 
  Row, 
  Space, 
  Typography,
  Checkbox,
} from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import DatePickers from '../../../components/datepickers/DatePickers';
import NewWindowTitle from '../../../components/PopUpItems/NewWindowTitle';
import NewWindowSearch from '../../../components/PopUpItems/NewWindowSearch';
import CommonTable from '../../../components/CommonTable';
import DatePickersSearch from '../../../components/CommonSearch/DatePickersSearch';


function handleChange(value) {}
function onChange(date, dateString) {}

const detailsColumns = [
    {
        title: '',
        dataIndex: 'check',
        key: 'check',
        width: 40,
        fixed: 'left',
    },
  {
    title: '입금일시',
    dataIndex: 'day',
    key: 'day',
    width: 150,
    fixed: 'left',
  },
  {
    title: '계좌번호',
    dataIndex: 'accountNum',
    key: 'accountNum',
    fixed: 'left',
    width: 150,
  },
  {
    title: '입금자명',
    dataIndex: 'personName',
    key: 'personName',
    fixed: 'left',
    width: 150,
  },
  {
    title: '이월잔액',
    dataIndex: 'balance',
    key: 'balance',
    align: 'right',
    width: 150,
  },
  {
    title: '입금금액',
    dataIndex: 'price',
    key: 'price',
    align: 'right',
    width: 150,
  },
  {
    title: '전체잔액',
    dataIndex: 'totalPrice',
    key: 'totalPrice',
    align: 'right',
    width: 150,
  },
  {
    title: '처리구분',
    dataIndex: 'category',
    key: 'category',
    width: 300,
  },
  {
    title: '사용잔액',
    dataIndex: 'balance2',
    key: 'balance2',
    align: 'right',
    width: 150,
  },
  {
    title: '메모',
    dataIndex: 'memo',
    key: 'memo',
    width: 300,
  },
];

const detailsData = [
  {
    key: '1',
    check: <Checkbox onChange={onChange}></Checkbox>,
    day: '2021-07-01 10:40:00',
    accountNum: '4444-5555-6666',
    personName: '토스페이먼츠㈜',
    balance: '5,000,000',
    price: '1,000,000,000',
    totalPrice: '1,000,000,000',
    category: <><Row className="txtRight"><Space><Checkbox onChange={onChange}>전액</Checkbox> <Input placeholder=""/></Space></Row></>,
    balance2: '1,000,000,000',
    memo: <Input placeholder=""/>,
  },
  {
    key: '2',
    check: <Checkbox onChange={onChange}></Checkbox>,
    day: '2021-07-01 10:40:00',
    accountNum: '4444-5555-6666',
    personName: '토스페이먼츠㈜',
    balance: '5,000,000',
    price: '1,000,000,000',
    totalPrice: '1,000,000,000',
    category: <><Row className="txtRight"><Space><Checkbox onChange={onChange}>전액</Checkbox> <Input placeholder=""/></Space></Row></>,
    balance2: '1,000,000,000',
    memo: <Input placeholder=""/>,
  },
  {
    key: '3',
    check: <Checkbox onChange={onChange}></Checkbox>,
    day: '2021-07-01 10:40:00',
    accountNum: '4444-5555-6666',
    personName: '토스페이먼츠㈜',
    balance: '5,000,000',
    price: '1,000,000,000',
    totalPrice: '1,000,000,000',
    category: <><Row className="txtRight"><Space><Checkbox onChange={onChange}>전액</Checkbox> <Input placeholder=""/></Space></Row></>,
    balance2: '1,000,000,000',
    memo: <Input placeholder=""/>,
  },
  {
    key: '4',
    check: <Checkbox onChange={onChange}></Checkbox>,
    day: '2021-07-01 10:40:00',
    accountNum: '4444-5555-6666',
    personName: '토스페이먼츠㈜',
    balance: '5,000,000',
    price: '1,000,000,000',
    totalPrice: '1,000,000,000',
    category: <><Row className="txtRight"><Space><Checkbox onChange={onChange}>전액</Checkbox> <Input placeholder=""/></Space></Row></>,
    balance2: '1,000,000,000',
    memo: <Input placeholder=""/>,
  },
  {
    key: '5',
    check: <Checkbox onChange={onChange}></Checkbox>,
    day: '2021-07-01 10:40:00',
    accountNum: '4444-5555-6666',
    personName: '토스페이먼츠㈜',
    balance: '5,000,000',
    price: '1,000,000,000',
    totalPrice: '1,000,000,000',
    category: <><Row className="txtRight"><Space><Checkbox onChange={onChange}>전액</Checkbox> <Input placeholder=""/></Space></Row></>,
    balance2: '1,000,000,000',
    memo: <Input placeholder=""/>,
  },
  {
    key: '6',
    check: <Checkbox onChange={onChange}></Checkbox>,
    day: '2021-07-01 10:40:00',
    accountNum: '4444-5555-6666',
    personName: '토스페이먼츠㈜',
    balance: '5,000,000',
    price: '1,000,000,000',
    totalPrice: '1,000,000,000',
    category: <><Row className="txtRight"><Space><Checkbox onChange={onChange}>전액</Checkbox> <Input placeholder=""/></Space></Row></>,
    balance2: '1,000,000,000',
    memo: <Input placeholder=""/>,
  },
  {
    key: '7',
    check: <Checkbox onChange={onChange}></Checkbox>,
    day: '2021-07-01 10:40:00',
    accountNum: '4444-5555-6666',
    personName: '토스페이먼츠㈜',
    balance: '5,000,000',
    price: '1,000,000,000',
    totalPrice: '1,000,000,000',
    category: <><Row className="txtRight"><Space><Checkbox onChange={onChange}>전액</Checkbox> <Input placeholder=""/></Space></Row></>,
    balance2: '1,000,000,000',
    memo: <Input placeholder=""/>,
  },
  {
    key: '8',
    check: <Checkbox onChange={onChange}></Checkbox>,
    day: '2021-07-01 10:40:00',
    accountNum: '4444-5555-6666',
    personName: '토스페이먼츠㈜',
    balance: '5,000,000',
    price: '1,000,000,000',
    totalPrice: '1,000,000,000',
    category: <><Row className="txtRight"><Space><Checkbox onChange={onChange}>전액</Checkbox> <Input placeholder=""/></Space></Row></>,
    balance2: '1,000,000,000',
    memo: <Input placeholder=""/>,
  },
  {
    key: '9',
    check: <Checkbox onChange={onChange}></Checkbox>,
    day: '2021-07-01 10:40:00',
    accountNum: '4444-5555-6666',
    personName: '토스페이먼츠㈜',
    balance: '5,000,000',
    price: '1,000,000,000',
    totalPrice: '1,000,000,000',
    category: <><Row className="txtRight"><Space><Checkbox onChange={onChange}>전액</Checkbox> <Input placeholder=""/></Space></Row></>,
    balance2: '1,000,000,000',
    memo: <Input placeholder=""/>,
  },
  {
    key: '10',
    check: <Checkbox onChange={onChange}></Checkbox>,
    day: '2021-07-01 10:40:00',
    accountNum: '4444-5555-6666',
    personName: '토스페이먼츠㈜',
    balance: '5,000,000',
    price: '1,000,000,000',
    totalPrice: '1,000,000,000',
    category: <><Row className="txtRight"><Space><Checkbox onChange={onChange}>전액</Checkbox> <Input placeholder=""/></Space></Row></>,
    balance2: '1,000,000,000',
    memo: <Input placeholder=""/>,
  },
];

const BD_0502 = (props) => {
  const onChange = (e) => {
    setValue(e.target.value);
  };
  const { Title } = Typography;

  return (
    <div className={'basic-layout','popup'}>
      <div>
        <h1 className="popupTitle">
            입금내역 조회
        </h1>
        <div className="search-form">
          <Form>
            <Row>
              <Col>
                <Title level={2} className="sub-tit">조회조건</Title>
              </Col>
            </Row>
            <Row>
              <Col flex={'auto'}>
                <Space>
                  <Form.Item label={'정산일'} style={{ marginRight: 22 }}>
                    <DatePicker onChange={onChange} style={{marginRight:3}} placeholder="2020-07-14"/>~
                    <DatePicker onChange={onChange} style={{marginLeft:3}} placeholder="2020-07-14"/>
                  </Form.Item>
                </Space>
              </Col>
            </Row>
            <Row>
              <Col style={{marginRight:30}}>
                <Space>
                  <Form.Item label={'계좌선택'}>
                    <Select defaultValue="1111-2222-3333" onChange={handleChange} title="검색조건샌택">
                      <Option value="1"></Option>
                      <Option value="2"></Option>
                    </Select>
                  </Form.Item>
                </Space>
              </Col>
              <Col flex={'1'}>
                <Space>
                  <Form.Item label={'검색'}>
                    <Space>
                      <Select defaultValue="입금자명" onChange={handleChange} title="검색조건샌택">
                        <Option value="1">금액</Option>
                        <Option value="2">메모</Option>
                      </Select>
                      <Input
                        style={{ color: '#666', width: 300 }}
                        title={'검색어를 입력해주세요.'}
                      />
                    </Space>
                  </Form.Item>
                </Space>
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
          </Form>
          </div>
        <div className="table-area">
            <Row className="deposit">
                <Col>
                    <strong>입금예정금액 : <span>1,470,000,000</span>원</strong>
                </Col>
                <Col>
                    <Space>
                        <Input allowClear title={'검색어를 입력해주세요.'} />
                        <Button type="primary">입급금액 확정</Button>
                    </Space>
                </Col>
            </Row>
          <CommonTable
            columns={detailsColumns}
            data={detailsData}
            unit
            tableTitle={'입금내역'}
          >
          </CommonTable>
        </div>
      </div>
    </div>
  );
};

export default BD_0502;
