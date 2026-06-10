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
import CommonTable from '../../../components/CommonTable';

const SY_0107 = (props) => {
  const { Title } = Typography;
  const columns = [
    {
      title: () => <Checkbox />,
      dataIndex: 'checkBox',
      key: 'checkBox',
      fixed:'left',
      width: 60,
      render: () => (
        <>
          <Checkbox />
        </>
      ),
    },
    {
      title: '번호',
      dataIndex: 'num',
      key: 'num',
      width: 80,
      fixed:'left',
    },
    {
      title: '그룹코드',
      dataIndex: 'groupCode',
      key: 'groupCode',
      width: 240,
      render: (v, r) => (
        <a
        href="#" className="linkTxt"
          onClick={(e) => {e.preventDefault(); 
            window.open(
              'SY_0109',
              '팝업창',
              'width=800, height=600, top=150, left=150'
            )}
          }
        >
          {v}
        </a>
      ),
    },
    {
      title: '그룹코드 설명',
      dataIndex: 'descriptionGroupCode',
      key: 'descriptionGroupCode',
      width: 400,
    },
    {
      title: '코드 수',
      dataIndex: 'countCode',
      key: 'countCode',
      width: 80,
    },
    {
      title: '최종수정일시',
      dataIndex: 'lastEditDate',
      key: 'lastEditDate',
      width: 150,
    },
  ];

  const data = [
    {
      key: '1',
      num: '1',
      groupCode: 'TRANSACTION_TYPE_CODE',
      descriptionGroupCode: 'Text contents text contents text contents',
      countCode: '1',
      lastEditDate: '2017-04-03 00:00:00',
      payment10: '1',
    },
    {
      key: '1',
      num: '1',
      groupCode: 'TRANSACTION_TYPE_CODE',
      descriptionGroupCode: 'Text contents text contents text contents',
      countCode: '1',
      lastEditDate: '2017-04-03 00:00:00',
      payment10: '1',
    },
    {
      key: '2',
      num: '2',
      groupCode: 'TRANSACTION_TYPE_CODE',
      descriptionGroupCode: 'Text contents text contents text contents',
      countCode: '1',
      lastEditDate: '2017-04-03 00:00:00',
      payment10: '1',
    },
    {
      key: '3',
      num: '3',
      groupCode: 'TRANSACTION_TYPE_CODE',
      descriptionGroupCode: 'Text contents text contents text contents',
      countCode: '1',
      lastEditDate: '2017-04-03 00:00:00',
    },
  ];

  return (
    <>
      <Card>
        <Title className="sub-tit" level={2}>
          권한그룹 등록/수정
        </Title>
        <div className="select-area" style={{ alignItems: 'flex-end'}}>
          <ul className="align-bottom">
            <li>
              <b className="search-b">그룹코드</b>
              <Input style={{marginTop: 10}}/>
            </li>
            <li>
            <b className="search-b">그룹코드 설명</b>
            <Input style={{marginTop: 10}}/>
            </li>
          </ul>
          <div className="btn_box sort-end">
            <Button  type="default">
              선택 초기화
            </Button>
            <Button className="mgl-10" type="primary" icon={<SearchOutlined />}>
              조회
            </Button>
          </div>
        </div>
      </Card>
      <Card className="table-area">
        <section>
          <CommonTable tableTitle="조회 결과" data={data} columns={columns}>
          <Button
                className="default"
                type="primary"
                onClick={() =>
                  window.open(
                    'SY_0108',
                    '팝업창',
                    'width=1000, height=1000, left=300, top=45, scrollbars=1 toolbar=no, menubar=no, location=no',
                  )
                }
              >
                등록
              </Button>
              <Button className="default" type="default">
                삭제
              </Button>
              <Select
                style={{ marginLeft: 10 }}
                defaultValue="50"
                className="select"
                onChange={(value) => {}}
              >
                <Select.Option value="50">50</Select.Option>
                <Select.Option value="100">100</Select.Option>
                <Select.Option value="200">200</Select.Option>
              </Select>
          </CommonTable>
          
        </section>
      </Card>
    </>
  );
};

export default SY_0107;
