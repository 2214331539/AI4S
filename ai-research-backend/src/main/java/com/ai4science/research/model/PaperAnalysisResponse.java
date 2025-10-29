package com.ai4science.research.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 论文分析响应数据
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PaperAnalysisResponse {
    private String paperTitle;
    private PaperAnalysis analysis;
}
