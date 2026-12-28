import { logger } from '../Utils/logger.js';

export default class CustomReporter {

    onTestBegin(test, result) {

        logger.info(`Starting test: ${test.title}`);
    }

    onStepEnd(test, result, step) {

        if (step.category === 'expect') {

            if (step.error) {

                logger.error(
                    `${test.title} | Validation failed: ${step.title}`
                );

            } else {

                logger.info(
                    `${test.title} | Validation completed: ${step.title}`
                );
            }
        }
    }

    onTestEnd(test, result) {

        if (result.status === 'passed') {

            logger.info(`Test passed: ${test.title}`);

        } else if (result.status !== test.expectedStatus) {

            logger.error(
                `Unexpected result: ${test.title} - ${result.status}`
            );

        } else {

            logger.info(`${test.title}: ${result.status}`);
        }
    }
}