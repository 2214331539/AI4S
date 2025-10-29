package com.ai4science.research.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 技术热度趋势数据点
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class HeatTrendData {
    private Integer year;
    private Integer publications;
}
