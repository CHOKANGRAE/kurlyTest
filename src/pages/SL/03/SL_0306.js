import React from 'react';
import {
  Button,
  Input,
  Table,
  Col,
  Space,
  Typography,
  Upload,
  message,
} from 'antd';
import NewWindowTitle from '../../../components/PopUpItems/NewWindowTitle';
import NewWindowSearch from '../../../components/PopUpItems/NewWindowSearch';
import CommonTable from '../../../components/CommonTable';
import { UploadOutlined } from '@ant-design/icons';

const SL_0306 = () => {
  const { Title } = Typography;
  const { TextArea } = Input;

  const columns = [
    {
      title: '작업일시',
      key: 'workDate',
      dataIndex: 'workDate',
      width: 150,
      fixed:'left',
    },
    {
      title: '작업자',
      key: 'worker',
      dataIndex: 'worker',
      width: 100,
      fixed:'left',
    },
    {
      title: '내용',
      key: 'content',
      dataIndex: 'content',
      width: 500,
    },
    {
      title: '첨부파일',
      key: 'file',
      dataIndex: 'file',
      width: 300,
    },
  ];

  const props = {
    name: 'file',
    action: 'https://www.mocky.io/v2/5cc8019d300000980a055e76',
    headers: {
      authorization: 'authorization-text',
    },
    onChange(info) {
      if (info.file.status !== 'uploading') {
        console.log(info.file, info.fileList);
      }
      if (info.file.status === 'done') {
        message.success(`${info.file.name} file uploaded successfully`);
      } else if (info.file.status === 'error') {
        message.error(`${info.file.name} file upload failed.`);
      }
    },
  };

  const data = [
    {
      workDate: '2020-10-20 12:59:59',
      worker: '김영섭',
      content: '내용없음',
      file: '철파일',
    },
  ];

  return (
    <div
      className={('basic-layout', 'popup')}
    >
      <div>
        <section className="sub-each">
          <div className="mb30">
            <Title level={2} className="sub-tit">
              월매출마감 마감 메모
            </Title>
            <TextArea rows={8} title={'내용을 입력해주세요.'} />
          </div>
          <div
            style={{
              display: 'flex',
              flex: 1,
              margin: 0,
              justifyContent: 'flex-end',
            }}
          >
            <div className="upload mb30">
              <div>
                <input id="file" type="file" name="file" title="파일첨부" />
                <Button type="default" style={{ padding: 0}}><label htmlFor="file" style={{ padding: '0 26px', lineHeight: '40px', display: 'block', cursor: 'pointer' }}>파일첨부</label></Button>
              </div>
              <Button type="default" className="file-delete">삭제</Button>
            </div>
          </div>

          <div className="center-buttons underLine" style={{ margin: 0 }}>
            <Space>
              <Button type="primary">확인</Button>
              <Button type="default">취소</Button>
            </Space>
          </div>
          <div className="table-area" style={{ marginTop: 30 }}>
            <CommonTable
              columns={columns}
              data={data}
              tableTitle={'월매출마감 메모 변경이력'}
              pagination
            />
          </div>  
        </section>
      </div>
    </div>
  );
};

export default SL_0306;
