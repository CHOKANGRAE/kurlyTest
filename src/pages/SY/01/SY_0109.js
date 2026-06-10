import React from 'react';
import { Card, Descriptions, Input, Typography } from 'antd';
import { DatePicker } from 'antd';
import { Select } from 'antd';
import { Radio } from 'antd';
import { Button } from 'antd';
import { SearchOutlined, UpSquareOutlined } from '@ant-design/icons';
import { DownloadOutlined } from '@ant-design/icons';
import { Table } from 'antd';
import Checkbox from 'antd/lib/checkbox/Checkbox';
import CommonTable from '../../../components/CommonTable';

const SY_0109 = (props) => {
  const onChange = (e) => {
    setValue(e.target.value);
  };
  const [value, setValue] = React.useState(2);
  const { Title } = Typography;
  const columns = [
    {
      title: '번호',
      dataIndex: 'num',
      key: 'num',
      width: 80,
      fixed:'left',
    },
    {
      title: '순서',
      dataIndex: 'sort',
      key: 'sort',
      fixed:'left',
      render: () => 
        <div className="btn-upDown">
        <button type="button"><span className='hide'>위로</span></button><button type="button"><span className='hide'>아래로</span></button>
        </div>
    },
    {
      title: '공통코드명',
      dataIndex: 'sameCodeName',
      key: 'sameCodeName',
      render: () => (
        <Input placeholder="영문대문자, 숫자, 언더바 '_'만 입력 가능" />
      ),
    },
    {
      title: '공통코드 설명',
      dataIndex: 'sameCodeDescription',
      key: 'sameCodeDescription',
      render: () => <Input placeholder="100자 내외로 입력" />,
    },
    {
      title: '사용여부',
      dataIndex: 'lastEditDate',
      key: 'lastEditDate',
      render: () => 
          <Radio.Group onChange={onChange} value={value}>
            <Radio value={1}>Y</Radio>
            <Radio value={2}>N</Radio>
          </Radio.Group>,
    },
    {
      title: '삭제',
      dataIndex: 'lastEditDate',
      key: 'lastEditDate',
      render: () => <button type="button" className="btnDel-2"><span className="hide">삭제</span></button>,
    },
  ];

  const data = [
    {
      key: '1',
      num: '1',
      sort: '',
      sameCodeName: 'Text contents text contents text contents',
      sameCodeDescription: '1',
      lastEditDate: <button type="button" className="btnDel-2"><span className="hide">삭제</span></button>,
      payment10: '1',
    },
    {
      key: '1',
      num: '1',
      sort: '',
      sameCodeName: 'Text contents text contents text contents',
      sameCodeDescription: '1',
      lastEditDate:<button type="button" className="btnDel-2"><span className="hide">삭제</span></button>,
      payment10: '1',
    },
    {
      key: '2',
      num: '2',
      sort: '',
      sameCodeName: 'Text contents text contents text contents',
      sameCodeDescription: '1',
      lastEditDate:<button type="button" className="btnDel-2"><span className="hide">삭제</span></button>,
      payment10: '1',
    },
    {
      key: '3',
      num: '3',
      sort: '',
      sameCodeName: 'Text contents text contents text contents',
      sameCodeDescription: '1',
      lastEditDate:<button type="button" className="btnDel-2"><span className="hide">삭제</span></button>,
    },
  ];

  return (
    <div className="popup2">
      <Title className="sub-tit" level={2}>
        그룹코드
      </Title>
      <Descriptions
        className="select-area clear"
        column={1}
        bordered
        labelStyle={{ width: 310, height: 45 }}
        contentStyle={{ height: 45, paddingTop: 0, paddingBottom: 0 }}
      >
        <Descriptions.Item label="그룹코드">
        TRANSACTION_TYPE
        </Descriptions.Item>
        <Descriptions.Item label="그룹코드 설명">
          <Input placeholder={'거래구분'} />
        </Descriptions.Item>
      </Descriptions>

      <div style={{ marginTop: 30 }}>
        <CommonTable
          tableTitle="공통 코드"
          pagination
          data={data}
          columns={columns}
        >
          <Button className="default btn-min-width" type="primary">
            추가
          </Button>
        </CommonTable>
      </div>
      <div className="btn_box sort-center">
        <Button className="default btn-min-width" type="primary">
          저장
        </Button>
        <Button className="default btn-min-width mgl-10">삭제</Button>
        <Button className="default btn-min-width mgl-10">목록</Button>
      </div>
    </div>
  );
};

export default SY_0109;
