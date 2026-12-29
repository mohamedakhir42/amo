package com.amo.api.hello;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class HelloService {

    private final String environment;

    public HelloService(@Value("${app.environment:local}") String environment) {
        this.environment = environment;
    }

    public HelloResponse greet() {
        return new HelloResponse("Hello from Spring", environment);
    }
}