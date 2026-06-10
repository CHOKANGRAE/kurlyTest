import React from 'react';
import { Card, Input, Row, Typography } from 'antd';
import { DatePicker } from 'antd';
import { Select } from 'antd';
import { Radio } from 'antd';
import { Button } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { DownloadOutlined } from '@ant-design/icons';
import { Table } from 'antd';
import Checkbox from 'antd/lib/checkbox/Checkbox';
import DatePickers from '../../../components/datepickers/DatePickers';
import CommonTable from '../../../components/CommonTable';

const SY_0100 = (props) => {
  const { Title } = Typography;
  const columns = [
    {
      title: '번호',
      dataIndex: 'num',
      key: 'num',
      fixed:'left',
      width: 80,
    },
    {
      title: '요청일시',
      dataIndex: 'requestDate',
      key: 'requestDate',
      fixed:'left',
      width: 150,
    },
    {
      title: '실행 메뉴',
      dataIndex: 'executionMenu',
      key: 'executionMenu',
      width: 150,
    },
    {
      title: '다운로드 진행상태',
      dataIndex: 'downloadState',
      key: 'downloadState',
      width: 150,
    },
    {
      title: '엑셀다운로드',
      dataIndex: 'downLoadExcel',
      key: 'downLoadExcel',
      width: 300,
    },
    {
      title: '최종다운로드 일시',
      dataIndex: 'lastDownLoadDate',
      key: 'lastDownLoadDate',
      width: 150,
    },
    {
      title: '다운로드 수',
      dataIndex: 'downloadCount',
      key: 'downloadCount',
      width: 100,
    },
  ];

  const data = [
    {
      key: '1',
      num: '1',
      requestDate: '2017-04-03 00:00:00',
      executionMenu: '일매출대사',
      
      downloadState: '다운로드 진행중',
      downLoadExcel: <button type="button" className="linkTxt" ><span className="hide">엑셀다운로드</span>일매출대사_210402_210404_01.cvs</button>,
      lastDownLoadDate: '2017-04-03 00:00:00',
      downloadCount: '1',
    },
    {
      key: '1',
      num: '1',
      groupCode: '2017-04-03 00:00:00',
      executionMenu: '일매출대사',
      
      downloadState: '다운로드 진행중',
      downLoadExcel: <button type="button" className="linkTxt" ><span className="hide">엑셀다운로드</span>일매출대사_210402_210404_01.cvs</button>,
      lastDownLoadDate: '2017-04-03 00:00:00',
      downloadCount: '1',
    },
    {
      key: '2',
      num: '2',
      groupCode: '2017-04-03 00:00:00',
      executionMenu: '일매출대사',
      
      downloadState: '다운로드 진행중',
      downLoadExcel: <button type="button" className="linkTxt" ><span className="hide">엑셀다운로드</span>일매출대사_210402_210404_01.cvs</button>,
      lastDownLoadDate: '2017-04-03 00:00:00',
      downloadCount: '1',
    },
    {
      key: '3',
      num: '3',
      groupCode: '2017-04-03 00:00:00',
      executionMenu: '일매출대사',
      
      downloadState: '다운로드 진행중',
      downLoadExcel: <button type="button" className="linkTxt" ><span className="hide">엑셀다운로드</span>일매출대사_210402_210404_01.cvs</button>,
      lastDownLoadDate: '2017-04-03 00:00:00',
      downloadCount: '1',
    },
  ];

  return (
    <>
      <Card>
        <Typography.Title level={2} className="sub-tit">
          검색조건
        </Typography.Title>
        <div
          className="select-area"
          style={{ display: 'flex', alignItems: 'flex-end' }}
        >
          <ul className="align-bottom">
            <li>
              <b className="search-b">요청일자</b>
              <div style={{ marginTop: 10 }}>
                <DatePickers />
              </div>
            </li>

            <li>
              <b className="search-b">실행메뉴</b>
              <div style={{ marginTop: 10 }}>
                <Select defaultValue="전체">
                  <Select.Option>전체</Select.Option>
                  <Select.Option>Y</Select.Option>
                  <Select.Option>N</Select.Option>
                </Select>
              </div>
            </li>
            <li>
              <b className="search-b">다운로드 진행상태</b>
              <div style={{ marginTop: 10 }}>
                <Select defaultValue="전체">
                  <Select.Option>전체</Select.Option>
                  <Select.Option>Y</Select.Option>
                  <Select.Option>N</Select.Option>
                </Select>
              </div>
            </li>
          </ul>
          <Button type="default">선택 초기화</Button>
          <Button
            type="primary"
            style={{ marginLeft: 10 }}
            icon={<SearchOutlined />}
          >
            조회
          </Button>
        </div>
      </Card>
      <Card className="table-area">
        <CommonTable
          data={data}
          columns={columns}
          pagination
          tableTitle="다운로드 목록"
        />
      </Card>
    </>
  );
};

export default SY_0100;
