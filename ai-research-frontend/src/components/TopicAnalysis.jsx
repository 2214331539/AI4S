import React, { useState } from 'react';
import { Input, Button, message, Spin, Card, Row, Col } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { getTopicAnalysis } from '../services/api';
import HeatTrendChart from './HeatTrendChart';
import EvolutionGraph from './EvolutionGraph';
import './TopicAnalysis.css';

//test data for HeatTrendChart
const TEST_DATA = [
  { name: '人工智能', value: 1200 },
  { name: '云计算', value: 950 },
  { name: '生物医药', value: 800 },
  { name: '新能源汽车', value: 750 },
  { name: '金融科技', value: 600 },
  { name: '芯片半导体', value: 550 },
  { name: '物联网', value: 420 },
  { name: '数字孪生', value: 310 },
  { name: '元宇宙', value: 200 },
  { name: '区块链', value: 150 },
  { name: '量子计算', value: 80 },
  { name: '边缘计算', value: 50 },
];


const TopicAnalysis = () => {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysisData, setAnalysisData] = useState(null);

  const handleAnalyze = async () => {
    if (!topic.trim()) {
      message.warning('请输入技术领域名称');
      return;
    }

    setLoading(true);
    try {
      const data = await getTopicAnalysis(topic.trim());
      setAnalysisData(data);
      message.success('分析报告生成成功！');
    } catch (error) {
      message.error('生成分析报告失败，请稍后重试');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="topic-analysis">
      {/* 搜索模块 */}
      <Card className="search-card" >
        <div className="search-container">
          <Input
            size="large"
            placeholder="请输入AI技术领域，如 Transformer"
            prefix={<SearchOutlined />}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onPressEnter={handleAnalyze}
            className="search-input"
          />
          <Button
            type="primary"
            size="large"
            icon={<SearchOutlined />}
            onClick={handleAnalyze}
            loading={loading}
            className="analyze-button"
          >
            生成分析报告
          </Button>
        </div>
      </Card>

      {/* 结果展示区 */}
      {loading && (
        <div className="loading-container">
          <Spin size="large" tip="正在生成分析报告..." />
        </div>
      )}

      {!loading && analysisData && (
        <div className="results-container">
          <Row gutter={[24, 24]}>
            {/* 领域热度分布图 */}
            <Col xs={24} lg={12}>
              <Card 
                title="🔥 领域热度分布图" 
                bordered={false}
                className="chart-card"
              >
                {/*<HeatTrendChart data={analysisData.subfieldHeat} />     {/* 传入的数据是 nalysisData.subfieldHeat   需要设计数据格式*/}
                <HeatTrendChart data={TEST_DATA} />
              </Card>
            </Col>

            {/* 技术演进图谱 */}
            <Col xs={24} lg={12}>
              <Card 
                title="🔗 技术演进图谱" 
                bordered={false}
                className="chart-card"
              >
                <EvolutionGraph data={analysisData.evolutionGraph} />   {/* 传入的数据是 nalysisData.evolutionGraph   需要设计数据格式*/}
              </Card>
            </Col>
          </Row>
        </div>
      )}

      {!loading && !analysisData && (
        <div className="empty-state">
          <SearchOutlined className="empty-icon" />
          <p>输入技术领域名称，开始分析</p>
        </div>
      )}
    </div>
  );
};

export default TopicAnalysis;
