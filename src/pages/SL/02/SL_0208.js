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
import DatePickersSearch from '../../../components/CommonSearch/DatePickersSearch';


function onChange(date, dateString) {}

const detailsColumns = [
  {
    title: '작업일시',
    dataIndex: 'day',
    key: 'day',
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
    title: '작업메뉴',
    dataIndex: 'workMenu',
    key: 'workMenu',
    width: 200,
  },
  {
    title: '작업명',
    dataIndex: 'work1',
    key: 'work1',
    width: 300,
  },
  {
    title: '작업내용',
    dataIndex: 'work2',
    key: 'work2',
    width: 300,
  },
];

const detailsData = [
  {
    key: '1',
    day: '2021-07-01 10:40:00',
    worker: '홍길동',
    workMenu: '대출정산 > 매출일 마감',
    work1: '확인완료 (버튼명)',
    work2: '채권 거래대사 확인완료',
  },
  {
    key: '2',
    day: '2021-07-01 10:40:00',
    worker: '홍길동',
    workMenu: '대출정산 > 매출일 마감',
    work1: '확인완료 (버튼명)',
    work2: '채권 거래대사 확인완료',
  },
  {
    key: '3',
    day: '2021-07-01 10:40:00',
    worker: '홍길동',
    workMenu: '대출정산 > 매출일 마감',
    work1: '확인완료 (버튼명)',
    work2: '채권 거래대사 확인완료',
  },
  {
    key: '4',
    day: '2021-07-01 10:40:00',
    worker: '홍길동',
    workMenu: '대출정산 > 매출일 마감',
    work1: '확인완료 (버튼명)',
    work2: '채권 거래대사 확인완료',
  },
  {
    key: '5',
    day: '2021-07-01 10:40:00',
    worker: '홍길동',
    workMenu: '대출정산 > 매출일 마감',
    work1: '확인완료 (버튼명)',
    work2: '채권 거래대사 확인완료',
  },
  {
    key: '6',
    day: '2021-07-01 10:40:00',
    worker: '홍길동',
    workMenu: '대출정산 > 매출일 마감',
    work1: '확인완료 (버튼명)',
    work2: '채권 거래대사 확인완료',
  },
  {
    key: '7',
    day: '2021-07-01 10:40:00',
    worker: '홍길동',
    workMenu: '대출정산 > 매출일 마감',
    work1: '확인완료 (버튼명)',
    work2: '채권 거래대사 확인완료',
  },
  {
    key: '8',
    day: '2021-07-01 10:40:00',
    worker: '홍길동',
    workMenu: '대출정산 > 매출일 마감',
    work1: '확인완료 (버튼명)',
    work2: '채권 거래대사 확인완료',
  },
  {
    key: '9',
    day: '2021-07-01 10:40:00',
    worker: '홍길동',
    workMenu: '대출정산 > 매출일 마감',
    work1: '확인완료 (버튼명)',
    work2: '채권 거래대사 확인완료',
  },
  {
    key: '10',
    day: '2021-07-01 10:40:00',
    worker: '홍길동',
    workMenu: '대출정산 > 매출일 마감',
    work1: '확인완료 (버튼명)',
    work2: '채권 거래대사 확인완료',
  },
];

const SL_0208 = (props) => {
  const { Title } = Typography;

  return (
    <div className={'basic-layout','popup'}>
      <div>
      <NewWindowTitle title="메뉴명" subTitle="작업이력 상세내역"/>
        <DatePickersSearch />
        <div className="table-area">
          <CommonTable
            columns={detailsColumns}
            data={detailsData}
            tableTitle={'일매출마감 작업이력'}
          >
          </CommonTable>
        </div>
      </div>
    </div>
  );
};

export default SL_0208;
