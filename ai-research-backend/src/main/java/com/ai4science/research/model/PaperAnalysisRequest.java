package com.ai4science.research.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 论文分析请求
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PaperAnalysisRequest {
    private String paperIdentifier;
}
