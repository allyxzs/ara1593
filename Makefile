.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1593 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1593 demo
grafico:
	./bin/ara1593 grafico assets/grafico.svg
serve:
	./bin/ara1593 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1593 grafico /tmp/ara1593-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1593-grafico-check.svg
	./bin/ara1593 demo > /dev/null
	./bin/ara1593 prep exemplo/audiencia.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
