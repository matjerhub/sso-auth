# syntax=docker/dockerfile:1
# Builder stage: Sets up the environment, installs dependencies, copies the Zitadel binary, and configures permissions for the application.
# This stage produces a runnable image that can be used for debugging.
FROM --platform=$BUILDPLATFORM debian:latest AS builder
ARG TARGETPLATFORM
# BINARY allows callers to pass a differently-named local build artifact.
# Defaults to 'zitadel' for release builds; set to 'zitadel.local' for local dev builds.
ARG BINARY=zitadel

RUN apt-get update && apt-get install ca-certificates -y

COPY apps/api/entrypoint.sh /app/entrypoint.sh
COPY ./.artifacts/bin/${TARGETPLATFORM}/${BINARY} /app/zitadel

RUN useradd -s "" --home / zitadel && \
    mkdir -p /zitadel/bootstrap /tmp/feature-026 && \
    chown -R zitadel /app /zitadel /tmp/feature-026 && \
    chmod +x /app/zitadel && \
    chown zitadel /app/entrypoint.sh && \
    chmod +x /app/entrypoint.sh

WORKDIR /app
ENV PATH="/app:${PATH}"

USER zitadel
ENTRYPOINT ["/app/entrypoint.sh"]

# Final stage: Creates a minimal container image with just the Zitadel binary and necessary files
FROM scratch AS final

LABEL org.opencontainers.image.title="MatjerHub SSO API" \
      org.opencontainers.image.description="MatjerHub-owned OIDC API built from the sso-auth source repository"

COPY --from=builder /etc/passwd /etc/passwd
COPY --from=builder /etc/ssl/certs /etc/ssl/certs
COPY --from=builder /app/zitadel /app/zitadel
COPY --from=builder /zitadel /zitadel
COPY --from=builder /tmp /tmp

HEALTHCHECK NONE
EXPOSE 8080

USER zitadel
ENTRYPOINT ["/app/zitadel"]
