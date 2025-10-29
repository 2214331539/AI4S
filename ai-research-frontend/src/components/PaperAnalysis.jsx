import React, { useState } from 'react';
import { Input, Button, message, Spin, Card, Typography, Divider } from 'antd';
import { FileSearchOutlined, BulbOutlined, ExperimentOutlined, TrophyOutlined } from '@ant-design/icons';
import { analyzePaper } from '../services/api';
import './PaperAnalysis.css';

const { Paragraph, Title, Text } = Typography;

const PaperAnalysis = () => {
  const [paperIdentifier, setPaperIdentifier] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysisData, setAnalysisData] = useState(null);

  const handleAnalyze = async () => {
    if (!paperIdentifier.trim()) {
      message.warning('请输入论文URL或arXiv ID');
      return;
    }

    setLoading(true);
    try {
      const data = await analyzePaper(paperIdentifier.trim());
      setAnalysisData(data);
      message.success('论文解读完成！');
    } catch (error) {
      message.error('论文解读失败，请稍后重试');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAnalyze();
    }
  };

  return (
    <div className="paper-analysis">
      {/* 输入模块 */}
      <Card className="input-card" bordered={false}>
        <div className="input-container">
          <Input
            size="large"
            placeholder="请输入论文URL或arXiv ID，如 https://arxiv.org/abs/1706.03762"
            prefix={<FileSearchOutlined />}
            value={paperIdentifier}
            onChange={(e) => setPaperIdentifier(e.target.value)}
            onKeyPress={handleKeyPress}
            className="paper-input"
          />
          <Button
            type="primary"
            size="large"
            icon={<FileSearchOutlined />}
            onClick={handleAnalyze}
            loading={loading}
            className="analyze-button"
          >
            AI解读论文
          </Button>
        </div>
      </Card>

      {/* 加载状态 */}
      {loading && (
        <div className="loading-container">
          <Spin size="large" tip="AI正在解读论文中..." />
        </div>
      )}

      {/* 分析结果区 */}
      {!loading && analysisData && (
        <div className="analysis-results">
          {/* 论文标题 */}
          <Card className="title-card" bordered={false}>
            <Title level={3} className="paper-title">
              📄 {analysisData.paperTitle}
            </Title>
          </Card>

          {/* 核心问题 */}
          <Card 
            className="analysis-card problem-card"
            bordered={false}
          >
            <div className="card-header">
              <BulbOutlined className="card-icon problem-icon" />
              <Title level={4} className="card-title">核心问题</Title>
            </div>
            <Divider className="card-divider" />
            <Paragraph className="card-content">
              {analysisData.analysis.problemStatement}
            </Paragraph>
          </Card>

          {/* 主要方法 */}
          <Card 
            className="analysis-card methodology-card"
            bordered={false}
          >
            <div className="card-header">
              <ExperimentOutlined className="card-icon methodology-icon" />
              <Title level={4} className="card-title">主要方法</Title>
            </div>
            <Divider className="card-divider" />
            <Paragraph className="card-content">
              {analysisData.analysis.methodology}
            </Paragraph>
          </Card>

          {/* 实验结果与结论 */}
          <Card 
            className="analysis-card results-card"
            bordered={false}
          >
            <div className="card-header">
              <TrophyOutlined className="card-icon results-icon" />
              <Title level={4} className="card-title">实验结果与结论</Title>
            </div>
            <Divider className="card-divider" />
            <Paragraph className="card-content">
              {analysisData.analysis.resultsAndConclusion}
            </Paragraph>
          </Card>
        </div>
      )}

      {/* 空状态 */}
      {!loading && !analysisData && (
        <div className="empty-state">
          <FileSearchOutlined className="empty-icon" />
          <p>输入论文URL或arXiv ID，开始AI智能解读</p>
          <Text type="secondary" className="example-text">
            示例: https://arxiv.org/abs/1706.03762
          </Text>
        </div>
      )}
    </div>
  );
};

export default PaperAnalysis;
