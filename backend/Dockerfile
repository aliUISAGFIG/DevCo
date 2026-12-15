# syntax=docker/dockerfile:1

# ---------------- Build-Phase ----------------

FROM eclipse-temurin:25-jdk-noble AS build

WORKDIR /workspace


RUN apt-get update \
    && apt-get install -y --no-install-recommends curl unzip \
    && rm -rf /var/lib/apt/lists/*

COPY .mvn/ .mvn/
COPY mvnw pom.xml ./


RUN sed -i 's/\r$//' mvnw \
    && chmod +x mvnw

COPY src/ src/

RUN --mount=type=cache,target=/root/.m2,sharing=locked \
    ./mvnw -B -ntp -DskipTests package

# ---------------- Runtime-Phase ----------------

FROM eclipse-temurin:25-jre-noble AS runtime

WORKDIR /app

# Fuehrt die Anwendung ohne Root-Rechte aus.
RUN groupadd --system --gid 10001 edameh \
    && useradd --system --uid 10001 --gid edameh \
       --no-create-home --shell /usr/sbin/nologin edameh

COPY --from=build /workspace/target/*.jar /app/app.jar

USER 10001:10001

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "/app/app.jar"]