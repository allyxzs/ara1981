.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1981 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1981 demo
grafico:
	./bin/ara1981 grafico assets/grafico.svg
serve:
	./bin/ara1981 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1981 grafico /tmp/ara1981-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1981-grafico-check.svg
	./bin/ara1981 demo > /dev/null
	./bin/ara1981 salt exemplo/salt.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
