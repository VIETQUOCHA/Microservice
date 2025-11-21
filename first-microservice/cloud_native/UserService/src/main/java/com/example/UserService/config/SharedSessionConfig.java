package com.example.UserService.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.session.web.http.CookieSerializer;
import org.springframework.session.web.http.DefaultCookieSerializer;

@Configuration
public class SharedSessionConfig {
    @Bean
    public CookieSerializer cookieSerializer() {
        DefaultCookieSerializer s = new DefaultCookieSerializer();
        s.setCookieName("JSESSIONID");
        s.setCookiePath("/");
        s.setSameSite("Lax");      // hoặc bỏ dòng này luôn (mặc định là Lax)
        s.setUseHttpOnlyCookie(true);
        // không setDomain, không setSecure
        return s;
    }
}
