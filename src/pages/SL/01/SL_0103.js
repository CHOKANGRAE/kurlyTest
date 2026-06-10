import React from 'react';
import { Button, Card, Input, Select, Typography } from 'antd';
import NewWindowTitle from '../../../components/PopUpItems/NewWindowTitle';
import NewWindowSearch from '../../../components/PopUpItems/NewWindowSearch';
import CommonTable from '../../../components/CommonTable';

const columns = [
  {
    title: '번호',
    dataIndex: 'num',
    key: 'name',
    width: 80,
    fixed: 'left',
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
    title: '결제금액',
    children: [
      {
        title: '컬리예정 마감내역',
        dataIndex: 'kurly',
        key: 'kurly',
        width: 150,
      },
      {
        title: '컬리 주문집계',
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
    kurly: '3,500',
    company: '네이버',
    difference: '-6,500',
    memo: (
      <div className="intable-inputset">
        <Input style={{ flex: 1 }} size={'small'} allowClear />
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
    key: '2',
    num: '2',
    day: '2021-07-01 23:50:00',
    orderNum: '',
    caseNum: '',
    kurly: '3,500',
    company: '네이버',
    difference: '-6,500',
    memo: (
      <div className="intable-inputset">
        <Input style={{ flex: 1 }} size={'small'} allowClear />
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
    fixed: 'left',
  },
  {
    title: '주문번호',
    dataIndex: 'orderNum',
    key: 'orderNum',
    width: 150,
    fixed: 'left',
  },
  {
    title: '작업자',
    dataIndex: 'worker',
    key: 'worker',
    width: 100,
    fixed: 'left',
  },
  {
    title: '내용',
    dataIndex: 'content',
    key: 'content',
    align: 'left',
    width: 300,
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

const SL_0103 = (props) => {
  const { Title } = Typography;
  return (
    <div
    className={('basic-layout', 'popup')}
  >
      <div>
        <NewWindowTitle title="정산구분명" subTitle="일매출대사 불일치 내역" />
        <div className="mb50">
          <Title level={2} className="sub-tit">
            조회조건
          </Title>
          <div>
            <NewWindowSearch>
              <Select defaultValue="주문번호" style={{ marginRight: 5 }}>
                <Select.Option value={1}>주문번호</Select.Option>
                <Select.Option value={2}>거래번호</Select.Option>
              </Select>
            </NewWindowSearch>
          </div>
        </div>
        <section className="table-area">
          <CommonTable
            columns={columns}
            data={data}
            unit
            tradeTitle="거래일"
            tradeDate="2020-07-03"
            lookUpTitle="거래일"
            lookUpDate="2020-07-03"
            tableTitle="불일치내역"
          />

          <CommonTable
            columns={detailsColumns}
            data={detailsData}
            tableTitle="일매출대사 불일치내역 메모 변경이력"
          />
        </section>
      </div>
    </div>
  );
};

export default SL_0103;
