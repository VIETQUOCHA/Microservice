// frontend/next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
    async rewrites() {
        return [
            // Proxy API user
            {
                source: "/api/user/:path*",
                destination: "http://user-service:8081/api/user/:path*",
            },
            // Proxy API task – ĐÚNG TÊN SERVICE TRONG DOCKER
            {
                source: "/api/tasks/:path*",
                destination: "http://task-service:8082/tasks/:path*",
            },
        ];
    },
};

export default nextConfig;