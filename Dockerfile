# Use Python 3.11 slim image for minimal size
FROM python:3.11-slim

# Set working directory
WORKDIR /app

# Create non-root user for security
RUN useradd -m -u 1000 appuser && \
    chown -R appuser:appuser /app

# Install Flask before copying application files (layer caching optimization)
RUN pip install --no-cache-dir flask

# Copy application files with proper ownership
COPY --chown=appuser:appuser app.py /app/
COPY --chown=appuser:appuser templates/ /app/templates/
COPY --chown=appuser:appuser static/ /app/static/

# Switch to non-root user
USER appuser

# Expose application port
EXPOSE 4242

# Set environment variables for Python optimization
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1

# Health check to ensure container is running properly
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD python3 -c "import urllib.request; urllib.request.urlopen('http://localhost:4242').read()" || exit 1

# Run application as non-root user
CMD ["python3", "app.py"]
