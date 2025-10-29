package com.ai4science.research.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * 领域分析响应数据
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class TopicAnalysisResponse {
    private String topic;
    private List<HeatTrendData> heatTrend;              // 时间趋势数据（保留）
    private List<SubfieldHeatData> subfieldHeat;        // 细分领域热度数据（新增）
    private EvolutionGraph evolutionGraph;
}
