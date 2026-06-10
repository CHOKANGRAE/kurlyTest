import React from 'react';
import {
  Button,
  Card,
  Form,
  Input,
  Select,
  Table,
  Col,
  Row,
  Space,
  Typography,
} from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import DatePickers from '../../../components/datepickers/DatePickers';
import NewWindowTitle from '../../../components/PopUpItems/NewWindowTitle';
import NewWindowSearch from '../../../components/PopUpItems/NewWindowSearch';
import CommonTable from '../../../components/CommonTable';

const columns = [
  {
    title: '번호',
    dataIndex: 'num',
    key: 'name',
    width: 80,
    fixed:'left',
  },
  {
    title: '거래일시',
    dataIndex: 'day',
    key: 'day',
    width: 150,
    fixed:'left',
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
    title: '원거래번호',
    dataIndex: 'caseNumOrigin',
    key: 'caseNumOrigin',
    width: 150,
  },
  {
    title: '승인번호',
    dataIndex: 'confirmNum',
    key: 'confirmNum',
    width: 150,
  },
  {
    title: '승인취소번호',
    dataIndex: 'cancelNum',
    key: 'cancelNum',
    width: 150,
  },
  {
    title: '거래구분',
    dataIndex: 'separate',
    key: 'separate',
    width: 100,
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
    ],
  },
  {
    title: '차액',
    dataIndex: 'difference',
    key: 'difference',
    width: 150,
    align: 'right',
  },
  {
    title: '메모',
    dataIndex: 'memo',
    key: 'memo',
    width: 500,
  },
];

const data = [
  {
    key: '1',
    num: '1',
    day: '2021-07-01 23:50:00',
    orderNum: '',
    caseNum: '',
    caseNumOrigin: '',
    confirmNum: '',
    cancelNum: '',
    separate: '승인',
    kurly: '3,500',
    company: '네이버',
    difference: '-6,500',
    memo: (
      <div className="intable-inputset">
        <Input
          style={{ flex: 1 }}
          size={'small'}
          allowClear
          title={'내용을 입력하세요. 최대 글자수 1000'}
        />
        <Button
          type="default"
          style={{ marginLeft: 10, marginRight: 5 }}
          onClick={() => alert('입력된 내용이 없습니다.')}
        >
          확인
        </Button>
        <Button type="default">취소</Button>
      </div>
    ),
  },
  {
    key: '1',
    num: '1',
    day: '2021-07-01 23:50:00',
    orderNum: '',
    caseNum: '',
    caseNumOrigin: '',
    confirmNum: '',
    cancelNum: '',
    separate: '승인',
    kurly: '3,500',
    company: '네이버',
    difference: '-6,500',
    memo: (
      <div className="intable-inputset">
        <Input
          style={{ flex: 1 }}
          size={'small'}
          allowClear
          title={'내용을 입력하세요. 최대 글자수 1000'}
        />
        <Button
          type="default"
          style={{ marginLeft: 10, marginRight: 5 }}
          onClick={() => alert('입력된 내용이 없습니다.')}
        >
          확인
        </Button>
        <Button type="default">취소</Button>
      </div>
    ),
  },
];

const detailsColumns = [
  {
    title: '작업일시',
    dataIndex: 'day',
    key: 'day',
    width: 150,
    fixed:'left',
  },
  {
    title: '주문번호',
    dataIndex: 'orderNum',
    key: 'orderNum',
    width: 150,
    fixed:'left',
  },
  {
    title: '작업자',
    dataIndex: 'worker',
    key: 'worker',
    width: 100,
    fixed:'left',
  },
  {
    title: '내용',
    dataIndex: 'content',
    key: 'content',
    align: 'left',
  },
];

const detailsData = [
  {
    key: '1',
    day: '2021-07-01 10:40:00',
    orderNum: '1587443776488',
    worker: 'AAA',
    content: '가나다라마바사',
  },
  {
    key: '2',
    day: '2021-07-01 10:40:00',
    orderNum: '1587443776488',
    worker: 'AAA',
    content: '가나다라마바사',
  },
  {
    key: '3',
    day: '2021-07-01 10:40:00',
    orderNum: '1587443776488',
    worker: 'AAA',
    content: '가나다라마바사',
  },
  {
    key: '4',
    day: '2021-07-01 10:40:00',
    orderNum: '1587443776488',
    worker: 'AAA',
    content: '가나다라마바사',
  },
  {
    key: '5',
    day: '2021-07-01 10:40:00',
    orderNum: '1587443776488',
    worker: 'AAA',
    content: '가나다라마바사',
  },
  {
    key: '6',
    day: '2021-07-01 10:40:00',
    orderNum: '1587443776488',
    worker: 'AAA',
    content: '가나다라마바사',
  },
  {
    key: '7',
    day: '2021-07-01 10:40:00',
    orderNum: '1587443776488',
    worker: 'AAA',
    content: '가나다라마바사',
  },
  {
    key: '8',
    day: '2021-07-01 10:40:00',
    orderNum: '1587443776488',
    worker: 'AAA',
    content: '가나다라마바사',
  },
  {
    key: '9',
    day: '2021-07-01 10:40:00',
    orderNum: '1587443776488',
    worker: 'AAA',
    content: '가나다라마바사',
  },
  {
    key: '10',
    day: '2021-07-01 10:40:00',
    orderNum: '1587443776488',
    worker: 'AAA',
    content: '가나다라마바사',
  },
];

const BD_0101 = (props) => {
  const { Title } = Typography;

  return (
    <div
      className={('basic-layout', 'popup')}
    >
      <div>
        <NewWindowTitle title="결제사명" subTitle="채권 거래대사 불일치 내역" />
        <NewWindowSearch formTitle={'조회조건'}>
          <Select defaultValue="주문번호" title="검색조건샌택">
            <Select.Option value={1}>주문번호</Select.Option>
            <Select.Option value={2}>거래번호</Select.Option>
          </Select>
        </NewWindowSearch>
        <div className="table-area" style={{ marginTop: 20}}>
          <CommonTable
            columns={columns}
            data={data}
            showDate
            unit
            tradeTitle={'거래일'}
            lookUpTitle={'조회일'}
            tradeDate={'2015-04-30'}
            lookupDate={'2020-03-20'}
            tableTitle={'채권 거래대사 요약'}
          ></CommonTable>
          <CommonTable
            columns={detailsColumns}
            data={detailsData}
            tableTitle={'거래대사 불일치 변경이력'}
          ></CommonTable>
        </div>
      </div>
    </div>
  );
};

export default BD_0101;
