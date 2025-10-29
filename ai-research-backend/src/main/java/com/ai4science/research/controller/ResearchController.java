package com.ai4science.research.controller;

import com.ai4science.research.model.PaperAnalysisRequest;
import com.ai4science.research.model.PaperAnalysisResponse;
import com.ai4science.research.model.TopicAnalysisResponse;
import com.ai4science.research.service.ResearchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * 科研分析API控制器
 */
@RestController
@RequestMapping("/api/research")
public class ResearchController {

    @Autowired
    private ResearchService researchService;

    /**
     * 领域分析接口
     * GET /api/research/topic/{topicName}
     */
    @GetMapping("/topic/{topicName}")
    public ResponseEntity<TopicAnalysisResponse> getTopicAnalysis(@PathVariable String topicName) {
        TopicAnalysisResponse response = researchService.getTopicAnalysis(topicName);
        return ResponseEntity.ok(response);
    }

    /**
     * 单篇论文解读接口
     * POST /api/research/paper
     */
    @PostMapping("/paper")
    public ResponseEntity<PaperAnalysisResponse> analyzePaper(@RequestBody PaperAnalysisRequest request) {
        PaperAnalysisResponse response = researchService.getPaperAnalysis(request.getPaperIdentifier());
        return ResponseEntity.ok(response);
    }
}
