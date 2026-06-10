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
} from 'antd';
import { DownloadOutlined, SearchOutlined } from '@ant-design/icons';
import DatePickers from '../../../components/datepickers/DatePickers';
import CommonTable from '../../../components/CommonTable';

function onChange(date, dateString) {}
function handleChange(value) {}

const BD_0700 = (props) => {
    const [value, setValue] = React.useState(2);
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
          title: '거래월',
          dataIndex: 'month',
          key: 'month',
          fixed: 'left',
          width: 100,
        },
        {
          title: '주문번호',
          dataIndex: 'orderNum',
          key: 'orderNum',
          width: 150,
        },
        {
          title: '거래번호',
          dataIndex: 'dealNum',
          key: 'dealNum',
          width: 150,
        },
        {
          title: '원거래번호',
          dataIndex: 'caseNum2',
          key: 'caseNum2',
          width: 150,
        },
        {
          title: '승인번호',
          dataIndex: 'okNum',
          key: 'okNum',
          width: 150,
        },
        {
          title: '승인취소번호',
          dataIndex: 'disOkNum',
          key: 'disOkNum',
          width: 150,
        },
        {
          title: '거래구분',
          dataIndex: 'dealCase',
          key: 'dealCase',
          width: 80,
        },
        {
          title: '결제금액',
          children: [
            {
              title: '컬리',
              dataIndex: 'kurly',
              key: 'kurly',
              width: 150,
            },
            {
              title: '결제사',
              dataIndex: 'company',
              key: 'company',
              width: 150,
            },
          ]
        },
        {
          title: '차액',
          dataIndex: 'payment1',
          key: 'payment1',
          align: 'right',
          width: 150,
        },
        {
          title: '메모',
          dataIndex: 'memo',
          key: 'memo',
          width: 300,
        },
        {
          title: '작업일시',
          dataIndex: 'day2',
          key: 'day2',
          width: 150,
        },
        {
          title: '작업자',
          dataIndex: 'worker',
          key: 'worker',
          width: 100,
        },
      ];
    
      const data = [
        {
          key: '1',
          num: '1',
          month: '2021-07-01',
          orderNum: '123456789',
          dealNum: '12345678912345',
          caseNum2: '123456789',
          okNum: '12345',
          disOkNum: '12345678',
          dealCase: '승인',
          kurly: '',
          company: 'LG CNS',
          payment1: '100,000,000',
          memo: '',
          day2: '2021-07-02 10:00:00',
          worker: '홍길동',
        },
        {
          key: '2',
          num: '2',
          month: '2021-07-01',
          orderNum: '123456789',
          dealNum: '12345678912345',
          caseNum2: '123456789',
          okNum: '12345',
          disOkNum: '12345678',
          dealCase: '승인',
          kurly: '',
          company: 'LG CNS',
          payment1: '100,000,000',
          memo: '',
          day2: '2021-07-02 10:00:00',
          worker: '홍길동',
        },
        {
          key: '3',
          num: '3',
          month: '2021-07-01',
          orderNum: '123456789',
          dealNum: '12345678912345',
          caseNum2: '123456789',
          okNum: '12345',
          disOkNum: '12345678',
          dealCase: '승인',
          kurly: '',
          company: 'LG CNS',
          payment1: '100,000,000',
          memo: '',
          day2: '2021-07-02 10:00:00',
          worker: '홍길동',
        },
        {
          key: '4',
          num: '4',
          month: '2021-07-01',
          orderNum: '123456789',
          dealNum: '12345678912345',
          caseNum2: '123456789',
          okNum: '12345',
          disOkNum: '12345678',
          dealCase: '승인',
          kurly: '',
          company: 'LG CNS',
          payment1: '100,000,000',
          memo: '',
          day2: '2021-07-02 10:00:00',
          worker: '홍길동',
        },
        {
          key: '5',
          num: '5',
          month: '2021-07-01',
          orderNum: '123456789',
          dealNum: '12345678912345',
          caseNum2: '123456789',
          okNum: '12345',
          disOkNum: '12345678',
          dealCase: '승인',
          kurly: '',
          company: 'LG CNS',
          payment1: '100,000,000',
          memo: '',
          day2: '2021-07-02 10:00:00',
          worker: '홍길동',
        },
        {
          key: '6',
          num: '6',
          month: '2021-07-01',
          orderNum: '123456789',
          dealNum: '12345678912345',
          caseNum2: '123456789',
          okNum: '12345',
          disOkNum: '12345678',
          dealCase: '승인',
          kurly: '',
          company: 'LG CNS',
          payment1: '100,000,000',
          memo: '',
          day2: '2021-07-02 10:00:00',
          worker: '홍길동',
        },
        {
          key: '7',
          num: '7',
          month: '2021-07-01',
          orderNum: '123456789',
          dealNum: '12345678912345',
          caseNum2: '123456789',
          okNum: '12345',
          disOkNum: '12345678',
          dealCase: '승인',
          kurly: '',
          company: 'LG CNS',
          payment1: '100,000,000',
          memo: '',
          day2: '2021-07-02 10:00:00',
          worker: '홍길동',
        },
        {
          key: '8',
          num: '8',
          month: '2021-07-01',
          orderNum: '123456789',
          dealNum: '12345678912345',
          caseNum2: '123456789',
          okNum: '12345',
          disOkNum: '12345678',
          dealCase: '승인',
          kurly: '',
          company: 'LG CNS',
          payment1: '100,000,000',
          memo: '',
          day2: '2021-07-02 10:00:00',
          worker: '홍길동',
        },
        {
          key: '9',
          num: '9',
          month: '2021-07-01',
          orderNum: '123456789',
          dealNum: '12345678912345',
          caseNum2: '123456789',
          okNum: '12345',
          disOkNum: '12345678',
          dealCase: '승인',
          kurly: '',
          company: 'LG CNS',
          payment1: '100,000,000',
          memo: '',
          day2: '2021-07-02 10:00:00',
          worker: '홍길동',
        },
        {
          key: '10',
          num: '10',
          month: '2021-07-01',
          orderNum: '123456789',
          dealNum: '12345678912345',
          caseNum2: '123456789',
          okNum: '12345',
          disOkNum: '12345678',
          dealCase: '승인',
          kurly: '',
          company: 'LG CNS',
          payment1: '100,000,000',
          memo: '',
          day2: '2021-07-02 10:00:00',
          worker: '홍길동',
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
                <Col style={{marginRight:30}}>
                    <Space>
                        <Form.Item label={'기준월'}>
                            <DatePicker onChange={onChange} picker="year" style={{marginRight:3}}/>~
                            <DatePicker onChange={onChange} picker="month" style={{marginLeft:3}}/>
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
                    </Form.Item>
                  </Space>
                </Col>
                <Col flex={'1'}>
                  <Space>
                    <Form.Item label={'조회'}>
                      <Space>
                        <Select defaultValue="주문번호" onChange={handleChange} title="검색조건샌택">
                          <Option value="1">주문번호</Option>
                          <Option value="2">거래번호</Option>
                        </Select>
                      </Space>
                      <Space style={{marginLeft:14}}>
                        <Input placeholder="주문번호를 입력하세요" style={{width:200}}/>
                        </Space>
                    </Form.Item>
                  </Space>
                </Col>
                <Col style={{marginTop:31}}>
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
                tradeTitle={'거래월'}
                lookUpTitle={'조회일'}
                tradeDate={'2015-04'}
                lookupDate={'2020-03-20'}
                tableTitle={'거래대사 내역조회'}
              >
               <Button
                  className="btn-down"
                  type="primary"
                  icon={<DownloadOutlined />}
                  onClick={() =>
                    confirm(
                      '요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 "일채권 예정마감_210701_210703_01.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다',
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

export default BD_0700;
