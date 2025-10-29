package com.ai4science.research.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 细分领域热度数据
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class SubfieldHeatData {
    private String name;           // 细分方向名称
    private Integer publications;  // 论文数量
    private String category;       // 所属分类（可选）
}
