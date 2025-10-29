import React from 'react';
import { Layout, Tabs, Typography } from 'antd';
import { ExperimentOutlined, FileSearchOutlined } from '@ant-design/icons';
import TopicAnalysis from './components/TopicAnalysis';
import PaperAnalysis from './components/PaperAnalysis';
import './App.css';

const { Header, Content } = Layout;
const { Title } = Typography;

function App() {
  const tabItems = [
    {
      key: '1',
      label: (
        <span>
          <ExperimentOutlined />
          领域全景分析
        </span>
      ),
      children: <TopicAnalysis />,
    },
    {
      key: '2',
      label: (
        <span>
          <FileSearchOutlined />
          单篇论文速读
        </span>
      ),
      children: <PaperAnalysis />,
    },
  ];

  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <div className="header-content">
          <ExperimentOutlined className="logo-icon" />
          <Title level={3} className="app-title">
            AI科研风向标
          </Title>
        </div>
      </Header>
      
      <Content className="app-content">
        <div className="content-wrapper">
          <Tabs 
            defaultActiveKey="1" 
            items={tabItems}
            size="large"
            className="main-tabs"
          />
        </div>
      </Content>
    </Layout>
  );
}

export default App;
