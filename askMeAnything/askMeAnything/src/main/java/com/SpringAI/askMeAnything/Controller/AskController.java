package com.SpringAI.askMeAnything.Controller;


import com.SpringAI.askMeAnything.Service.AiService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class AskController {

    private final AiService aiService;

    public AskController(AiService aiService) {
        this.aiService = aiService;
    }

    @PostMapping("/ask")
    public String ask(@RequestBody String question) {
        return aiService.ask(question);
    }
}

