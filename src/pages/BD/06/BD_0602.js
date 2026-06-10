import React from 'react';
import {
  Button,
  Card,
  Input,
  Table,
  Col, 
  Row, 
  Space, 
  Typography,
} from 'antd';
import { DownloadOutlined} from '@ant-design/icons';
import NewWindowTitle from '../../../components/PopUpItems/NewWindowTitle';
import NewWindowSearch from '../../../components/PopUpItems/NewWindowSearch';
import CommonTable from '../../../components/CommonTable';

const detailsColumns = [
  {
    title: '번호',
    dataIndex: 'num',
    key: 'num',
    width: 80,
    fixed: 'left',
  },
  {
    title: '거래일',
    dataIndex: 'day',
    key: 'day',
    width: 120,
    fixed: 'left',
  },
  {
    title: '결제사',
    dataIndex: 'company',
    key: 'company',
    width: 150,
    fixed: 'left',
  },
  {
    title: '컬리 거래내역',
    children: [
        {
            title: '건수',
            dataIndex: 'thead1',
            key: 'thead1',
            width: 100,
        },
        {
            title: '과세 공급가',
            dataIndex: 'thead2',
            key: 'thead2',
            align: 'right',
            width: 150,
        },
        {
            title: '면세공급가',
            dataIndex: 'thead3',
            key: 'thead3',
            align: 'right',
            width: 150,
        },
        {
            title: '세액',
            dataIndex: 'thead4',
            key: 'thead4',
            align: 'right',
            width: 150,
        },
        {
            title: '결제금액',
            dataIndex: 'thead5',
            key: 'thead5',
            align: 'right',
            width: 150,
        },
        {
            title: '결제수단별 상세내역',
            children: [
                {
                    title: '결제수단',
                    dataIndex: 'thead6',
                    key: 'thead6',
                    width: 120,
                },
                {
                    title: '건수',
                    dataIndex: 'thead7',
                    key: 'thead7',
                    width: 100,
                },
                {
                    title: '결제금액',
                    dataIndex: 'thead8',
                    key: 'thead8',
                    width: 150,
                    align: 'right',
                },
                {
                    title: 'PG 수수료율(%)',
                    dataIndex: 'thead9',
                    key: 'thead9',
                    width: 80,
                },
                {
                    title: 'PG 수수료 공급가액',
                    dataIndex: 'thead10',
                    key: 'thead10',
                    width: 150,
                },
                {
                    title: 'PG 수수료 부가세',
                    dataIndex: 'thead11',
                    key: 'thead11',
                    width: 150,
                },
                {
                    title: 'PG 수수료 합계',
                    dataIndex: 'thead12',
                    key: 'thead12',
                    width: 150,
                },
            ]
        },
        {
            title: '입금예정금액',
            dataIndex: 'thead13',
            key: 'thead13',
            align: 'right',
            width: 150,
        },
    ]
  },
  {
      title: '예정마감상태',
      dataIndex: 'thead14',
      key: 'thead14',
      width: 100,
  },
];

const detailsData = [
  {
    key: '1',
    num: '1',
    day: '2021-07-01',
    company: 'LG CNS',
    thead1: '1',
    thead2: '100,000',
    thead3: '100,000',
    thead4: '100,000',
    thead5: '100,000',
    thead6: '스마일캐시',
    thead7: '1,000',
    thead8: '100,000',
    thead9: '100%',
    thead10: '100,000',
    thead11: '100,000',
    thead12: '100,000',
    thead13: '100,000',
    thead14: '완료',
  },
  {
    key: '2',
    num: '2',
    day: '2021-07-01',
    company: 'LG CNS',
    thead1: '1',
    thead2: '100,000',
    thead3: '100,000',
    thead4: '100,000',
    thead5: '100,000',
    thead6: '스마일캐시',
    thead7: '1,000',
    thead8: '100,000',
    thead9: '100%',
    thead10: '100,000',
    thead11: '100,000',
    thead12: '100,000',
    thead13: '100,000',
    thead14: <a href="#" className='linkTxt' title="일별 예정마감 내역 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0200', '', 'width=800, height=600, top=150, left=150')}}>미완료</a>,
  },
];

const BD_0602 = (props) => {
  const { Title } = Typography;

  return (
    <div className={'basic-layout','popup'}>
      <div>
      <NewWindowTitle title="결제사명" subTitle="일별 예정마감 내역"/>
        <div className="table-area">
          <CommonTable
            columns={detailsColumns}
            data={detailsData}
            showDate
            unit
            tradeTitle={'거래월'}
            lookUpTitle={'조회일'}
            tradeDate={'2015-04'}
            lookupDate={'2020-03-20'}
            tableTitle={'일별 예정마감 내역'}
          ><Button
          className="btn-down"
          type="primary"
          icon={<DownloadOutlined />}
          onClick={() =>
            confirm(
              '요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “월채권마감_일별LGCNS예정마감내역_2107_210805_01.csv“ 입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다.',
            )
          }
        >
          액셀 다운로드
        </Button>
          </CommonTable>
        </div>
      </div>
    </div>
  );
};

export default BD_0602;
