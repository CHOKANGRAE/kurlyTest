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

const BD_0800 = (props) => {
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
          title: '정산월',
          dataIndex: 'month',
          key: 'month',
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
          title: '건수',
          dataIndex: 'case',
          key: 'case',
          width: 100,
        },
        {
            title: '결제수단',
            dataIndex: 'dealCase',
            key: 'dealCase',
            width: 120,
        },
        {
          title: '입금예정금액',
          dataIndex: 'pay1',
          key: 'pay1',
          align: 'right',
          width: 150,
        },
        {
          title: '실제입금금액',
          dataIndex: 'pay2',
          key: 'pay2',
          align: 'right',
          width: 150,
        },
        {
          title: '정산대사 차액',
          children: [
              {
                title: '미수채권',
                children: [
                    {
                        title: '건수차액',
                        dataIndex: 'pay3',
                        key: 'pay3',
                        align: 'right',
                        width: 150,
                    },
                    {
                        title: '수수료차액',
                        dataIndex: 'pay4',
                        key: 'pay4',
                        align: 'right',
                        width: 150,
                    },
                ]
              },
              {
                title: '채권회수',
                children: [
                    {
                        title: '건수차액',
                        dataIndex: 'pay5',
                        key: 'pay5',
                        align: 'right',
                        width: 150,
                    },
                    {
                        title: '수수료차액',
                        dataIndex: 'pay6',
                        key: 'pay6',
                        align: 'right',
                        width: 150,
                    },
                ]
              },
          ]
        },
        {
          title: '보정처리금액',
          children: [
              {
                title: '가수금',
                dataIndex: 'pay7',
                key: 'pay7',
                align: 'right',
                width: 150,
              },
              {
                title: '가지급금',
                dataIndex: 'pay8',
                key: 'pay8',
                align: 'right',
                width: 150,
              },
          ]
        },
        {
          title: '보정처리 메모',
          dataIndex: 'memo',
          key: 'memo',
          width: 500,
        },
        {
          title: '업로드한 파일',
          dataIndex: 'file',
          key: 'file',
          width: 200,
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
          company: '네이버',
          case: '10,000',
          dealCase: '네이버페이 포인트',
          pay1: '979,000,000',
          pay2: '979,000',
          pay3: '979',
          pay4: '9,790',
          pay5: '97',
          pay6: '9',
          pay7: '979,000,000',
          pay8: '979,000,000',
          memo: '페이코 홍길동에게 추가 입금 분, 익일 정산대금에 추가 입금 받기로 함.',
          file: '210701_payco_kim.csv',
          day2: '2021-07-02 10:00:00',
          worker: '홍길동',
        },
        {
          key: '2',
          num: '2',
          month: '2021-07-01',
          company: '네이버',
          case: '10,000',
          dealCase: '네이버페이 포인트',
          pay1: '979,000,000',
          pay2: '979,000',
          pay3: '979',
          pay4: '9,790',
          pay5: '97',
          pay6: '9',
          pay7: '979,000,000',
          pay8: '979,000,000',
          memo: '페이코 홍길동에게 추가 입금 분, 익일 정산대금에 추가 입금 받기로 함.',
          file: '210701_payco_kim.csv',
          day2: '2021-07-02 10:00:00',
          worker: '홍길동',
        },
        {
          key: '3',
          num: '3',
          month: '2021-07-01',
          company: '네이버',
          case: '10,000',
          dealCase: '네이버페이 포인트',
          pay1: '979,000,000',
          pay2: '979,000',
          pay3: '979',
          pay4: '9,790',
          pay5: '97',
          pay6: '9',
          pay7: '979,000,000',
          pay8: '979,000,000',
          memo: '페이코 홍길동에게 추가 입금 분, 익일 정산대금에 추가 입금 받기로 함.',
          file: '210701_payco_kim.csv',
          day2: '2021-07-02 10:00:00',
          worker: '홍길동',
        },
        {
          key: '4',
          num: '4',
          month: '2021-07-01',
          company: '네이버',
          case: '10,000',
          dealCase: '네이버페이 포인트',
          pay1: '979,000,000',
          pay2: '979,000',
          pay3: '979',
          pay4: '9,790',
          pay5: '97',
          pay6: '9',
          pay7: '979,000,000',
          pay8: '979,000,000',
          memo: '페이코 홍길동에게 추가 입금 분, 익일 정산대금에 추가 입금 받기로 함.',
          file: '210701_payco_kim.csv',
          day2: '2021-07-02 10:00:00',
          worker: '홍길동',
        },
        {
          key: '5',
          num: '5',
          month: '2021-07-01',
          company: '네이버',
          case: '10,000',
          dealCase: '네이버페이 포인트',
          pay1: '979,000,000',
          pay2: '979,000',
          pay3: '979',
          pay4: '9,790',
          pay5: '97',
          pay6: '9',
          pay7: '979,000,000',
          pay8: '979,000,000',
          memo: '페이코 홍길동에게 추가 입금 분, 익일 정산대금에 추가 입금 받기로 함.',
          file: '210701_payco_kim.csv',
          day2: '2021-07-02 10:00:00',
          worker: '홍길동',
        },
        {
          key: '6',
          num: '6',
          month: '2021-07-01',
          company: '네이버',
          case: '10,000',
          dealCase: '네이버페이 포인트',
          pay1: '979,000,000',
          pay2: '979,000',
          pay3: '979',
          pay4: '9,790',
          pay5: '97',
          pay6: '9',
          pay7: '979,000,000',
          pay8: '979,000,000',
          memo: '페이코 홍길동에게 추가 입금 분, 익일 정산대금에 추가 입금 받기로 함.',
          file: '210701_payco_kim.csv',
          day2: '2021-07-02 10:00:00',
          worker: '홍길동',
        },
        {
          key: '7',
          num: '7',
          month: '2021-07-01',
          company: '네이버',
          case: '10,000',
          dealCase: '네이버페이 포인트',
          pay1: '979,000,000',
          pay2: '979,000',
          pay3: '979',
          pay4: '9,790',
          pay5: '97',
          pay6: '9',
          pay7: '979,000,000',
          pay8: '979,000,000',
          memo: '페이코 홍길동에게 추가 입금 분, 익일 정산대금에 추가 입금 받기로 함.',
          file: '210701_payco_kim.csv',
          day2: '2021-07-02 10:00:00',
          worker: '홍길동',
        },
        {
          key: '8',
          num: '8',
          month: '2021-07-01',
          company: '네이버',
          case: '10,000',
          dealCase: '네이버페이 포인트',
          pay1: '979,000,000',
          pay2: '979,000',
          pay3: '979',
          pay4: '9,790',
          pay5: '97',
          pay6: '9',
          pay7: '979,000,000',
          pay8: '979,000,000',
          memo: '페이코 홍길동에게 추가 입금 분, 익일 정산대금에 추가 입금 받기로 함.',
          file: '210701_payco_kim.csv',
          day2: '2021-07-02 10:00:00',
          worker: '홍길동',
        },
        {
          key: '9',
          num: '9',
          month: '2021-07-01',
          company: '네이버',
          case: '10,000',
          dealCase: '네이버페이 포인트',
          pay1: '979,000,000',
          pay2: '979,000',
          pay3: '979',
          pay4: '9,790',
          pay5: '97',
          pay6: '9',
          pay7: '979,000,000',
          pay8: '979,000,000',
          memo: '페이코 홍길동에게 추가 입금 분, 익일 정산대금에 추가 입금 받기로 함.',
          file: '210701_payco_kim.csv',
          day2: '2021-07-02 10:00:00',
          worker: '홍길동',
        },
        {
          key: '10',
          num: '10',
          month: '2021-07-01',
          company: '네이버',
          case: '10,000',
          dealCase: '네이버페이 포인트',
          pay1: '979,000,000',
          pay2: '979,000',
          pay3: '979',
          pay4: '9,790',
          pay5: '97',
          pay6: '9',
          pay7: '979,000,000',
          pay8: '979,000,000',
          memo: '페이코 홍길동에게 추가 입금 분, 익일 정산대금에 추가 입금 받기로 함.',
          file: '210701_payco_kim.csv',
          day2: '2021-07-02 10:00:00',
          worker: '홍길동',
        },
      ];

    return(
        <>
          <Form>
            <Card>
              <Row>
                <Col>
                  <Title level={2} className="sub-tit">조회조건</Title>
                </Col>
              </Row>
              <Row className="select-area">
                <Col style={{marginRight:30}}>
                    <Space>
                        <Form.Item label={'기준월'}>
                            <DatePicker onChange={onChange} picker="year" style={{marginRight:3}}/>~
                            <DatePicker onChange={onChange} picker="month" style={{marginLeft:3}}/>
                        </Form.Item>
                    </Space>
                </Col>
                <Col flex={'1'} style={{marginRight:30}}>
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
                tradeTitle={'정산월'}
                lookUpTitle={'조회일'}
                tradeDate={'2015-04'}
                lookupDate={'2020-03-20'}
                tableTitle={'일채권 확정마감 내역조회'}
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
        </>
    );
};

export default BD_0800;
