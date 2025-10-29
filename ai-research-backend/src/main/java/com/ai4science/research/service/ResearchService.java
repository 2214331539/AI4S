package com.ai4science.research.service;

import com.ai4science.research.model.*;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

/**
 * 科研分析服务（使用Mock数据）
 */
@Service
public class ResearchService {

    /**
     * 获取领域分析数据
     */
    public TopicAnalysisResponse getTopicAnalysis(String topicName) {
        TopicAnalysisResponse response = new TopicAnalysisResponse();
        response.setTopic(topicName);
        
        // Mock 热度趋势数据
        response.setHeatTrend(generateMockHeatTrend(topicName));
        
        // Mock 细分领域热度数据
        response.setSubfieldHeat(generateMockSubfieldHeat(topicName));
        
        // Mock 技术演进图谱
        response.setEvolutionGraph(generateMockEvolutionGraph(topicName));
        
        return response;
    }

    /**
     * 获取论文分析数据
     */
    public PaperAnalysisResponse getPaperAnalysis(String paperIdentifier) {
        PaperAnalysisResponse response = new PaperAnalysisResponse();
        
        // 根据不同的论文标识符返回不同的Mock数据
        if (paperIdentifier.contains("1706.03762") || paperIdentifier.toLowerCase().contains("attention")) {
            response.setPaperTitle("Attention Is All You Need");
            
            PaperAnalysis analysis = new PaperAnalysis();
            analysis.setProblemStatement("传统的序列转换模型（如RNN、LSTM）受限于顺序计算的特性，难以并行化，并且在处理长距离依赖关系时面临挑战。");
            analysis.setMethodology("本文提出了一种全新的网络架构——Transformer，它完全摒弃了循环和卷积结构，仅依赖于自注意力（Self-Attention）机制来捕捉输入和输出序列中的全局依赖关系。");
            analysis.setResultsAndConclusion("在WMT 2014英德翻译任务上，Transformer取得了28.4的BLEU得分，超越了当时所有已发表的模型，同时训练成本大大降低。实验证明，基于注意力的模型在质量和效率上都极具优势。");
            
            response.setAnalysis(analysis);
        } else {
            // 默认返回一个通用的Mock数据
            response.setPaperTitle("AI Research Paper (Mock Data)");
            
            PaperAnalysis analysis = new PaperAnalysis();
            analysis.setProblemStatement("该论文针对现有方法的局限性，提出了一个新的研究问题，旨在解决领域内的关键技术挑战。");
            analysis.setMethodology("作者提出了一种创新的方法论，结合了多种先进技术，包括深度学习、强化学习等，构建了一个端到端的解决方案。");
            analysis.setResultsAndConclusion("实验结果表明，该方法在多个基准数据集上均取得了state-of-the-art的性能，显著优于现有方法，为该领域的研究提供了新的思路。");
            
            response.setAnalysis(analysis);
        }
        
        return response;
    }

    /**
     * 生成Mock热度趋势数据
     */
    private List<HeatTrendData> generateMockHeatTrend(String topicName) {
        List<HeatTrendData> heatTrend = new ArrayList<>();
        
        if (topicName.equalsIgnoreCase("Transformer")) {
            heatTrend.add(new HeatTrendData(2017, 5));
            heatTrend.add(new HeatTrendData(2018, 89));
            heatTrend.add(new HeatTrendData(2019, 450));
            heatTrend.add(new HeatTrendData(2020, 1200));
            heatTrend.add(new HeatTrendData(2021, 3500));
            heatTrend.add(new HeatTrendData(2022, 7800));
        } else {
            // 为其他主题生成通用数据
            heatTrend.add(new HeatTrendData(2018, 20));
            heatTrend.add(new HeatTrendData(2019, 85));
            heatTrend.add(new HeatTrendData(2020, 230));
            heatTrend.add(new HeatTrendData(2021, 580));
            heatTrend.add(new HeatTrendData(2022, 1200));
            heatTrend.add(new HeatTrendData(2023, 2500));
        }
        
        return heatTrend;
    }

    /**
     * 生成Mock细分领域热度数据
     */
    private List<SubfieldHeatData> generateMockSubfieldHeat(String topicName) {
        List<SubfieldHeatData> subfieldHeat = new ArrayList<>();
        
        if (topicName.equalsIgnoreCase("Transformer") || topicName.equalsIgnoreCase("AI")) {
            // Transformer/AI领域的细分方向
            subfieldHeat.add(new SubfieldHeatData("自然语言处理", 5800, "应用领域"));
            subfieldHeat.add(new SubfieldHeatData("计算机视觉", 4500, "应用领域"));
            subfieldHeat.add(new SubfieldHeatData("语音识别", 2300, "应用领域"));
            subfieldHeat.add(new SubfieldHeatData("BERT模型", 3200, "模型架构"));
            subfieldHeat.add(new SubfieldHeatData("GPT系列", 4100, "模型架构"));
            subfieldHeat.add(new SubfieldHeatData("Vision Transformer", 2800, "模型架构"));
            subfieldHeat.add(new SubfieldHeatData("多模态学习", 1900, "研究方向"));
            subfieldHeat.add(new SubfieldHeatData("预训练模型", 3600, "研究方向"));
            subfieldHeat.add(new SubfieldHeatData("模型压缩", 1500, "优化技术"));
            subfieldHeat.add(new SubfieldHeatData("知识蒸馏", 1200, "优化技术"));
            subfieldHeat.add(new SubfieldHeatData("注意力机制", 2700, "核心技术"));
            subfieldHeat.add(new SubfieldHeatData("自监督学习", 2100, "学习范式"));
        } else if (topicName.toLowerCase().contains("深度学习") || topicName.toLowerCase().contains("deep learning")) {
            // 深度学习领域
            subfieldHeat.add(new SubfieldHeatData("卷积神经网络", 3800, "架构"));
            subfieldHeat.add(new SubfieldHeatData("循环神经网络", 2200, "架构"));
            subfieldHeat.add(new SubfieldHeatData("生成对抗网络", 2900, "架构"));
            subfieldHeat.add(new SubfieldHeatData("图神经网络", 2400, "架构"));
            subfieldHeat.add(new SubfieldHeatData("强化学习", 3100, "学习方法"));
            subfieldHeat.add(new SubfieldHeatData("迁移学习", 1800, "学习方法"));
            subfieldHeat.add(new SubfieldHeatData("对比学习", 1600, "学习方法"));
            subfieldHeat.add(new SubfieldHeatData("目标检测", 2500, "应用"));
            subfieldHeat.add(new SubfieldHeatData("语义分割", 1900, "应用"));
        } else {
            // 通用领域细分
            subfieldHeat.add(new SubfieldHeatData("核心算法", 2800, "基础"));
            subfieldHeat.add(new SubfieldHeatData("模型优化", 2100, "基础"));
            subfieldHeat.add(new SubfieldHeatData("数据处理", 1800, "基础"));
            subfieldHeat.add(new SubfieldHeatData("特征工程", 1500, "基础"));
            subfieldHeat.add(new SubfieldHeatData("实际应用", 3200, "应用"));
            subfieldHeat.add(new SubfieldHeatData("性能评估", 1200, "评估"));
            subfieldHeat.add(new SubfieldHeatData("系统架构", 1900, "工程"));
            subfieldHeat.add(new SubfieldHeatData("分布式训练", 1400, "工程"));
        }
        
        return subfieldHeat;
    }

    /**
     * 生成Mock技术演进图谱
     */
    private EvolutionGraph generateMockEvolutionGraph(String topicName) {
        EvolutionGraph graph = new EvolutionGraph();
        
        if (topicName.equalsIgnoreCase("Transformer")) {
            // Transformer演进图谱
            List<GraphNode> nodes = Arrays.asList(
                new GraphNode("p1", "Attention Is All You Need (2017)"),
                new GraphNode("p2", "BERT (2018)"),
                new GraphNode("p3", "GPT-2 (2019)"),
                new GraphNode("p4", "T5 (2020)"),
                new GraphNode("p5", "Vision Transformer (ViT) (2020)")
            );
            
            List<GraphEdge> edges = Arrays.asList(
                new GraphEdge("p1", "p2"),
                new GraphEdge("p1", "p3"),
                new GraphEdge("p1", "p4"),
                new GraphEdge("p1", "p5")
            );
            
            graph.setNodes(nodes);
            graph.setEdges(edges);
        } else {
            // 为其他主题生成通用图谱
            List<GraphNode> nodes = Arrays.asList(
                new GraphNode("p1", "Foundation Paper (2018)"),
                new GraphNode("p2", "Method A (2019)"),
                new GraphNode("p3", "Method B (2020)"),
                new GraphNode("p4", "Advanced Approach (2021)"),
                new GraphNode("p5", "State-of-the-art (2022)")
            );
            
            List<GraphEdge> edges = Arrays.asList(
                new GraphEdge("p1", "p2"),
                new GraphEdge("p1", "p3"),
                new GraphEdge("p2", "p4"),
                new GraphEdge("p3", "p4"),
                new GraphEdge("p4", "p5")
            );
            
            graph.setNodes(nodes);
            graph.setEdges(edges);
        }
        
        return graph;
    }
}
