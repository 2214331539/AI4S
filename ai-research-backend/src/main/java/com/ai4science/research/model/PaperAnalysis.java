package com.ai4science.research.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 论文分析内容
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PaperAnalysis {
    private String problemStatement;
    private String methodology;
    private String resultsAndConclusion;
}
