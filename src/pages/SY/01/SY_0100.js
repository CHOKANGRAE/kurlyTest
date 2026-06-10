import React from 'react';
import { Card, Input, Typography } from 'antd';
import { DatePicker } from 'antd';
import { Select } from 'antd';
import { Radio } from 'antd';
import { Button } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { DownloadOutlined } from '@ant-design/icons';
import { Table } from 'antd';
import Checkbox from 'antd/lib/checkbox/Checkbox';
import CommonTable from '../../../components/CommonTable';
import NewWindowSearch from '../../../components/PopUpItems/NewWindowSearch';

const SY_0100 = (props) => {
  const columns = [
    {
      title: '번호',
      dataIndex: 'num',
      key: 'name',
      flxed: 'left',
      width: 80,
    },
    {
      title: '선택',
      dataIndex: 'userName',
      key: 'userName',
      width: 80,
      flxed: 'left',
      render: () => <Checkbox />,
    },
    {
      title: '사용자ID',
      dataIndex: 'userId',
      key: 'userId',
      width: 120,
      flxed: 'left',
    },
    {
      title: '이름',
      dataIndex: 'userName',
      key: 'userName',
      width: 100,
      flxed: 'left',
    },
    {
      title: '접근권한 그룹',
      dataIndex: 'accessGroup',
      key: 'accessGroup',
      width: 120,
    },
    {
      title: '알람 수신여부',
      dataIndex: 'alarmYN',
      key: 'alarmYN',
      width: 120,
    },

    {
      title: '알람 수신채널',
      dataIndex: 'alarmChannel',
      key: 'alarmChannel',
      width: 120,
    },

    {
      title: 'e-mail',
      dataIndex: 'email',
      key: 'email',
      width: 300,
    },

    {
      title: '등록일',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 120,
    },

    {
      title: '사용만료일',
      dataIndex: 'endDate',
      key: 'endDate',
      width: 120,
    },
  ];

  const data = [
    {
      key: '1',
      num: '1',
      userName: '홍길동',
      userId: <a href="SY_0102" className="linkTxt" title="해당페이지로 가기">zmf1119</a>,
      accessGroup: 'FA 관리자',
      alarmYN: 'Y',
      alarmChannel: 'Slack, email',
      email: 'zmf1118@gmail.com',
      createdAt: '2017-04-10',
      endDate: '2019-02-25',
      payment10: '1',
    },
    {
      key: '2',
      num: '2',
      userName: '홍길동',
      userId: <a href="SY_0102" className="linkTxt" title="해당페이지로 가기">zmf1119</a>,
      accessGroup: 'FA 관리자',
      alarmYN: 'Y',
      alarmChannel: 'Slack, email',
      email: 'zmf1118@gmail.com',
      createdAt: '2017-04-10',
      endDate: '2019-02-25',
      payment10: '1',
    },
    {
      key: '3',
      num: '3',
      userId: <a href="SY_0102" className="linkTxt" title="해당페이지로 가기">zmf1119</a>,
      accessGroup: 'FA 관리자',
      alarmYN: 'Y',
      alarmChannel: 'Slack, email',
      email: 'zmf1118@gmail.com',
      createdAt: '2017-04-10',
      endDate: '2019-02-25',
    },
  ];

  return (
    <>
      <Card>
        <Typography.Title level={2} className="sub-tit">
          조회조건
        </Typography.Title>

        <div className="select-area">
          <ul className="align-bottom">
            <li>
              <b className="search-b">검색</b>
              <div style={{ marginTop: 10}}>
              <Select defaultValue="이름">
                <Select.Option>이름</Select.Option>
                <Select.Option>사용자 ID</Select.Option>
                <Select.Option>e-mail</Select.Option>
                <Select.Option>접근권한 그룹</Select.Option>
              </Select>
              </div>
            </li>
            <li className="search-input-li">
              <div className="search-input-wrapper">
                <Input />
              </div>
            </li>
            <li>
              <div className="btn_box">
                <Button type="default">
                  선택 초기화
                </Button>
                <Button type="primary" className="mgl-10" icon={<SearchOutlined />}>
                  조회
                </Button>
              </div>
            </li>
          </ul>
        </div>
      </Card>
      <Card className="table-area">
        <section>
          <CommonTable
            columns={columns}
            data={data}
            showDate
            unit
            tableTitle="사용자 목록"
            tradeTitle="거래일"
            lookUpTitle="조회일"
            tradeDate="2021-06-01"
            lookupDate="2021-06-03"
          >
            <Button className="default" type="primary" onClick={() => location.href='SY_0101'}>
              신규 사용자 등록<span className="hide">해당페이지로 가기 (새 창 열림)</span>
            </Button>
            <Button className="default" type="default">
              계정삭제
            </Button>
          </CommonTable>
        </section>
      </Card>
    </>
  );
};

export default SY_0100;
