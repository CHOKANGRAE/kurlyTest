import React from 'react';
import { Card, Input } from 'antd';
import { DatePicker } from 'antd';
import { Select } from 'antd';
import { Radio } from 'antd';
import { Button, Typography } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { DownloadOutlined } from '@ant-design/icons';
import { Table } from 'antd';
import Checkbox from 'antd/lib/checkbox/Checkbox';
import CommonTable from '../../../components/CommonTable';

const SY_0105 = (props) => {
  const { Title } = Typography;
  const columns = [
    {
      title: '번호',
      dataIndex: 'num',
      key: 'name',
      flxed: 'left',
      width: 80,
    },
    {
      title: '권한그룹명',
      dataIndex: 'accessGroup',
      key: 'accessGroup',
      flxed: 'left',
      width: 120,
    },
    {
      title: '등록자수',
      dataIndex: 'addUserCount',
      key: 'addUserCount',
      width: 100,
    },
    {
      title: '마감권한 구분',
      dataIndex: 'finishAcess',
      key: 'finishAcess',
      width: 140,
    },
    {
      title: '등록일시',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 120,
    },
    {
      title: '사용만료일시',
      dataIndex: 'endDate',
      key: 'endDate',
      width: 120,
    },

    {
      title: '등록자',
      dataIndex: 'createUser',
      key: 'createUser',
      width: 100,
    },

    {
      title: '사용여부',
      dataIndex: 'useYN',
      key: 'useYN',
      width: 80,
    },
  ];

  const data = [
    {
      key: '1',
      num: '1',
      accessGroup: <a href="#" className="linkTxt" title="해당페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('SY_0106',' 권한그룹 등록/수정','_blank','width=800, height=600, top=150, left=150')}}>FA 마스터</a>,
      addUserCount: '1000명',
      userId: 'zmf1119',
      finishAcess: '최종 마감구분',
      alarmYN: 'Y',
      createUser: '홍길동',
      useYN: 'Y',
      createdAt: '2017-04-10',
      endDate: '2019-02-25',
      payment10: '1',
    },
    {
      key: '2',
      num: '2',
      accessGroup: <a href="#" className="linkTxt" title="해당페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('SY_0106',' 권한그룹 등록/수정','_blank','width=800, height=600, top=150, left=150')}}>FA 마스터</a>,
      addUserCount: '1000명',
      userId: 'zmf1119',
      finishAcess: '최종 마감구분',
      alarmYN: 'Y',
      createUser: '길동이',
      useYN: 'Y',
      createdAt: '2017-04-10',
      endDate: '2019-02-25',
      payment10: '1',
    },
    {
      key: '3',
      num: '3',
      accessGroup: <a href="#" className="linkTxt" title="해당페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('SY_0106',' 권한그룹 등록/수정','_blank','width=800, height=600, top=150, left=150')}}>FA 마스터</a>,
      addUserCount: '1000명',
      userId: 'zmf1119',
      finishAcess: '최종 마감구분',
      alarmYN: 'Y',
      createUser: '길동이',
      useYN: 'Y',
      createdAt: '2017-04-10',
      endDate: '2019-02-25',
    },
  ];

  return (
    <>
      <Card>
        <Typography.Title level={2} className="sub-tit">
          검색조건
        </Typography.Title>
        <div className="select-area">
          <ul className="align-bottom">
            <li>
              <b className="search-b">권한그룹명</b>
              <div className="mgt-10">
              <Select defaultValue="전체">
                <Select.Option>전체</Select.Option>
                <Select.Option>등록된 권한</Select.Option>
                <Select.Option>그룹명</Select.Option>
                <Select.Option>리스트</Select.Option>
              </Select>
              </div>
            </li>
            <li>
              <b className="search-b">사용여부</b>
              <div className="mgt-10">
              <Select defaultValue="전체">
                <Select.Option>전체</Select.Option>
                <Select.Option>Y</Select.Option>
                <Select.Option>N</Select.Option>
              </Select>
              </div>
            </li>
            <li className="sort-end">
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
            tableTitle="권한 그룹 목록"
          >
            <Button
              type="primary"
              style={{ fontWeight: 300 }}
              onClick={() =>
                window.open(
                  'SY_0106',
                  '팝업창',
                  'width=1000, height=1000, left=300, top=45, scrollbars=1 toolbar=no, menubar=no, location=no',
                )
              }
            >
              권한 그룹 등록
            </Button>
          </CommonTable>
        </section>
      </Card>
    </>
  );
};

export default SY_0105;
